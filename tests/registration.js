const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-registration-'));
const postgresTest = process.env.TEST_REGISTRATION_POSTGRES === 'true';
process.env.DB_DRIVER = postgresTest ? 'postgres' : 'sqlite';
process.env.DB_PATH = path.join(dir, 'test.sqlite');
process.env.APP_SECRET_KEY = 'registration-test-key-only-32-characters';
process.env.PILOT_REGISTRATION = 'true';
const db = require('../db');
const reg = require('../services/registration');
const billing = require('../services/billing');
after(async () => {
  if (postgresTest) await db.pgPool.end();
  else await new Promise(resolve => db.db.close(resolve));
  fs.rmSync(dir, { recursive: true, force: true });
});

test('piloto: concorrência, concessão, cobrança, desafio e rollback', async t => {
  await db.runAsync('CREATE TABLE users (id TEXT PRIMARY KEY, name TEXT, email TEXT UNIQUE, password_hash TEXT, role TEXT, daily_limit INTEGER, status TEXT, plan TEXT)');
  await db.runAsync('CREATE TABLE subscriptions (id TEXT PRIMARY KEY, user_id TEXT, status TEXT, plan TEXT, asaas_subscription_id TEXT, updated_at TIMESTAMP)');
  await db.runAsync('CREATE TABLE system_settings (key TEXT PRIMARY KEY, value TEXT)');
  await reg.init();
  const user = n => ({ id: `u${n}`, name: 'Teste', email: `u${n}@example.invalid`, passwordHash: 'not-a-login-hash' });
  await t.test('50 vagas: concorrência na última vaga admite apenas uma', async () => {
    await reg.createUser({ ...user('admin'), role: 'admin' });
    for (let i = 0; i < 49; i++) await reg.createUser(user(i));
    const results = await Promise.allSettled([reg.createUser(user(49)), reg.createUser(user(50))]);
    assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
    assert.equal(results.find(r => r.status === 'rejected').reason.status, 409);
    assert.equal(Number((await db.getAsync("SELECT COUNT(*) AS n FROM users WHERE role != 'admin'")).n), 50);
    await assert.rejects(reg.changeRole('uadmin', 'user'), { status: 409 });
    assert.equal((await db.getAsync("SELECT role FROM users WHERE id = 'uadmin'")).role, 'admin');
  });
  await t.test('cadastro não concede uso; editar cota não contorna pagamento', async () => {
    assert.equal(await reg.hasAccess('u0'), false);
    await db.runAsync("UPDATE users SET daily_limit = 999999 WHERE id = 'u0'");
    assert.equal(await reg.hasAccess('u0'), false);
    assert.equal(await reg.hasAccess('uadmin'), true);
  });
  await t.test('10 gratuidades: concessões concorrentes respeitam teto e revogação', async () => {
    for (let i = 0; i < 9; i++) await reg.setFreeGrant(`u${i}`, true, 'uadmin');
    const results = await Promise.allSettled([reg.setFreeGrant('u9', true, 'uadmin'), reg.setFreeGrant('u10', true, 'uadmin')]);
    assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
    assert.equal(Number((await db.getAsync('SELECT COUNT(*) AS n FROM free_account_grants')).n), 10);
    await reg.setFreeGrant('u0', true, 'uadmin'); // idempotente
    await reg.setFreeGrant('u0', false, 'uadmin');
    assert.equal(await reg.hasAccess('u0'), false);
    await reg.setFreeGrant('u11', true, 'uadmin');
    assert.equal(await reg.hasAccess('u11'), true);
  });
  await t.test('cancelamento não concede vaga gratuita; pagamento autorizado não libera', async () => {
    await db.runAsync("INSERT INTO subscriptions VALUES ('s1','u20','pending','bronze','asaas-test',CURRENT_TIMESTAMP)");
    await billing.handleWebhook({ event: 'PAYMENT_AUTHORIZED', payment: { subscription: 'asaas-test' } });
    assert.equal(await reg.hasAccess('u20'), false);
    await billing.handleWebhook({ event: 'PAYMENT_CONFIRMED', payment: { subscription: 'asaas-test' } });
    assert.equal(await reg.hasAccess('u20'), true);
    await billing.handleWebhook({ event: 'SUBSCRIPTION_CANCELLED', payment: { subscription: 'asaas-test' } });
    assert.equal(await reg.hasAccess('u20'), false);
    assert.equal((await db.getAsync("SELECT plan FROM users WHERE id = 'u20'")).plan, 'aguardando_pagamento');
    await billing.handleWebhook({ event: 'PAYMENT_CONFIRMED', payment: { subscription: 'asaas-test' } });
    assert.equal(await reg.hasAccess('u20'), false);
    await billing.applyPlanToUser('u11', 'gratuito');
    assert.equal(await reg.hasAccess('u11'), true);
  });
  await t.test('desafio exige solução, expiração e uso único persistido', async () => {
    const c = await reg.challenge();
    let number = 0;
    while (crypto.createHash('sha256').update(c.salt + number).digest('hex') !== c.challenge && number <= c.maxnumber) number++;
    const payload = Buffer.from(JSON.stringify({ ...c, number })).toString('base64');
    await reg.consumeChallenge(payload);
    await assert.rejects(reg.consumeChallenge(payload), { status: 400 });
    await assert.rejects(reg.consumeChallenge('invalid'), { status: 400 });
    const tampered = Buffer.from(JSON.stringify({ ...c, number: number + 1 })).toString('base64');
    await assert.rejects(reg.consumeChallenge(tampered), { status: 400 });
    const key = crypto.createHmac('sha256', process.env.APP_SECRET_KEY).update('falou-registration-altcha-v1').digest('hex');
    const expired = await require('altcha-lib').createChallenge({ hmacKey: key, number: 0, expires: new Date(Date.now() - 10000) });
    await assert.rejects(reg.consumeChallenge(Buffer.from(JSON.stringify({ ...expired, number: 0 })).toString('base64')), { status: 400 });
  });
});

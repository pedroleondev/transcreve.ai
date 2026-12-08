// T-28: limites do piloto serializados no banco, inclusive entre replicas.
const path = require('path');
const crypto = require('crypto');
const { isPostgres, pgPool, runAsync, getAsync } = require('../db');
const { createChallenge, verifySolution } = require('altcha-lib');
const enabled = () => process.env.PILOT_REGISTRATION === 'true';
const fail = (status, message) => Object.assign(new Error(message), { status });
const LIMIT = 50;
const FREE_LIMIT = 10;

async function transaction(work) {
  let conn, query, close;
  if (isPostgres) {
    conn = await pgPool.connect();
    query = async (sql, args = []) => {
      let n = 0;
      return (await conn.query(sql.replace(/\?/g, () => `$${++n}`), args)).rows;
    };
    close = () => conn.release();
  } else {
    const sqlite3 = require('sqlite3');
    conn = await new Promise((resolve, reject) => {
      const c = new sqlite3.Database(process.env.DB_PATH || path.join(__dirname, '..', 'turboscribe.sqlite'), err => err ? reject(err) : resolve(c));
    });
    conn.configure('busyTimeout', 15000);
    query = (sql, args = []) => new Promise((resolve, reject) => conn.all(sql, args, (err, rows) => err ? reject(err) : resolve(rows)));
    close = () => new Promise((resolve, reject) => conn.close(err => err ? reject(err) : resolve()));
  }
  try {
    await query(isPostgres ? 'BEGIN' : 'BEGIN IMMEDIATE');
    if (isPostgres) await query('SELECT pg_advisory_xact_lock(28005010)');
    const result = await work(query);
    await query('COMMIT');
    return result;
  } catch (error) {
    await query('ROLLBACK').catch(() => {});
    throw error;
  } finally { await close(); }
}

async function init() {
  await runAsync(`CREATE TABLE IF NOT EXISTS free_account_grants (user_id TEXT PRIMARY KEY REFERENCES users(id), granted_by TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  await runAsync(`CREATE TABLE IF NOT EXISTS registration_challenges (signature TEXT PRIMARY KEY, expires_at BIGINT NOT NULL)`);
}

async function ensureCapacity(q) {
  const [row] = await q("SELECT COUNT(*) AS n FROM users WHERE role != 'admin'");
  if (Number(row.n) >= LIMIT) throw fail(409, 'As 50 vagas de cadastro estão preenchidas.');
}

async function createUser({ id, name, email, passwordHash, role = 'user', status = 'pending_verification', dailyLimit = 0 }) {
  return transaction(async q => {
    if ((await q('SELECT id FROM users WHERE email = ?', [email])).length) throw fail(409, 'Já existe uma conta com este e-mail.');
    if (role !== 'admin') await ensureCapacity(q);
    await q('INSERT INTO users (id, name, email, password_hash, role, daily_limit, status, plan) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, name, email, passwordHash, role, role === 'admin' ? dailyLimit : 0, status, 'aguardando_pagamento']);
  });
}

async function changeRole(id, role) {
  return transaction(async q => {
    const [user] = await q('SELECT role FROM users WHERE id = ?', [id]);
    if (!user) throw fail(404, 'Usuário não encontrado.');
    if (role !== 'admin' && user.role === 'admin') await ensureCapacity(q);
    if (role === 'admin') await q('DELETE FROM free_account_grants WHERE user_id = ?', [id]);
    await q('UPDATE users SET role = ? WHERE id = ?', [role, id]);
  });
}

async function setFreeGrant(id, grant, actor) {
  return transaction(async q => {
    const [user] = await q('SELECT role FROM users WHERE id = ?', [id]);
    if (!user) throw fail(404, 'Usuário não encontrado.');
    if (user.role === 'admin') throw fail(400, 'Administradores não ocupam vagas gratuitas.');
    if (grant) {
      if ((await q('SELECT user_id FROM free_account_grants WHERE user_id = ?', [id])).length) return;
      if ((await q("SELECT id FROM subscriptions WHERE user_id = ? AND status IN ('pending','active','overdue')", [id])).length) throw fail(409, 'Cancele a assinatura antes de conceder gratuidade.');
      const [count] = await q('SELECT COUNT(*) AS n FROM free_account_grants');
      if (Number(count.n) >= FREE_LIMIT) throw fail(409, 'As 10 vagas gratuitas já foram concedidas. Revogue uma antes de conceder outra.');
      await q('INSERT INTO free_account_grants (user_id, granted_by) VALUES (?, ?)', [id, actor]);
      await q("UPDATE users SET plan = 'gratuito', daily_limit = 3 WHERE id = ?", [id]);
    } else {
      await q('DELETE FROM free_account_grants WHERE user_id = ?', [id]);
      const paid = await q("SELECT id FROM subscriptions WHERE user_id = ? AND status = 'active'", [id]);
      if (!paid.length) await q("UPDATE users SET plan = 'aguardando_pagamento', daily_limit = 0 WHERE id = ?", [id]);
    }
  });
}

async function hasAccess(id) {
  if (!enabled()) return true;
  return Boolean(await getAsync(`SELECT id FROM users WHERE id = ? AND (role = 'admin' OR EXISTS (SELECT 1 FROM free_account_grants g WHERE g.user_id = users.id) OR EXISTS (SELECT 1 FROM subscriptions s WHERE s.user_id = users.id AND s.status = 'active'))`, [id]));
}

function hmacKey() {
  const key = process.env.APP_SECRET_KEY;
  if (!key) throw fail(503, 'Verificação de segurança indisponível.');
  return crypto.createHmac('sha256', key).update('falou-registration-altcha-v1').digest('hex');
}

async function challenge() {
  return createChallenge({ hmacKey: hmacKey(), algorithm: 'SHA-256', maxNumber: 100000, expires: new Date(Date.now() + 300000) });
}

async function consumeChallenge(payload) {
  if (typeof payload !== 'string' || payload.length > 4096) throw fail(400, 'Conclua a verificação de segurança.');
  let data, valid = false;
  try {
    data = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
    if (data.algorithm === 'SHA-256' && Number.isInteger(data.number) && data.number >= 0 && data.number <= 100000) valid = await verifySolution(payload, hmacKey(), true);
  } catch (_) { /* entrada inválida */ }
  if (!valid) throw fail(400, 'Verificação inválida ou expirada. Tente novamente.');
  const expires = Number(new URLSearchParams(data.salt.split('?')[1]).get('expires')) * 1000;
  if (!Number.isFinite(expires) || expires <= Date.now() || expires > Date.now() + 310000) throw fail(400, 'Verificação expirada.');
  await transaction(async q => {
    await q('DELETE FROM registration_challenges WHERE expires_at < ?', [Date.now()]);
    if ((await q('SELECT signature FROM registration_challenges WHERE signature = ?', [data.signature])).length) throw fail(400, 'Verificação já utilizada. Tente novamente.');
    await q('INSERT INTO registration_challenges (signature, expires_at) VALUES (?, ?)', [data.signature, expires]);
  });
}

module.exports = { enabled, init, createUser, changeRole, setFreeGrant, hasAccess, challenge, consumeChallenge, transaction, LIMIT, FREE_LIMIT };

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

test('HTTP: cadastro, confirmação, uso, admin e widget', { timeout: 60000 }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-register-http-'));
  const dbPath = path.join(dir, 'db.sqlite');
  const port = 23481;
  const root = path.resolve(__dirname, '..');
  const child = spawn(process.execPath, ['server.js'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], env: {
    ...process.env, DB_DRIVER: 'sqlite', DB_PATH: dbPath, PORT: String(port), NODE_ENV: 'production',
    JWT_SECRET: 'isolated-registration-jwt-key', APP_SECRET_KEY: 'a'.repeat(64),
    ADMIN_EMAIL: 'admin@example.invalid', ADMIN_PASSWORD: 'OnlyTest123!',
    PILOT_REGISTRATION: 'true', PUBLIC_REGISTRATION_ENABLED: 'true',
    SMTP_HOST: '', SMTP_USER: '', SMTP_PASS: '', REGISTRATION_REQUIRES_SMTP: 'false',
    BILLING_STRICT: 'false', OPENROUTER_API_KEY: '', ASAAS_API_KEY: '',
  }});
  let startupLog = '';
  child.stdout.on('data', data => { startupLog += data; });
  child.stderr.on('data', data => { startupLog += data; });
  let db;
  const request = async (route, body, token, method = 'POST') => {
    const response = await fetch(`http://127.0.0.1:${port}${route}`, {
      method: body === undefined ? 'GET' : method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    return { status: response.status, data: await response.json() };
  };
  try {
    let ready = false;
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw new Error('Servidor isolado encerrou: ' + startupLog);
      try { if ((await request('/api/health')).status === 200) { ready = true; break; } } catch (_) {}
      await new Promise(r => setTimeout(r, 150));
    }
    assert.equal(ready, true, startupLog);
    db = new (require('sqlite3').Database)(dbPath);
    const get = sql => new Promise((resolve, reject) => db.get(sql, (e, row) => e ? reject(e) : resolve(row)));
    const body = { name: 'Teste isolado', email: 'customer@example.invalid', password: 'OnlyTest123!', password_confirmation: 'OnlyTest123!' };
    assert.equal((await request('/api/auth/register', { ...body, password_confirmation: 'different' })).status, 400);
    assert.equal((await request('/api/auth/register', body)).status, 400);
    const { data: c } = await request('/api/auth/challenge');
    let number = 0;
    while (crypto.createHash('sha256').update(c.salt + number).digest('hex') !== c.challenge && number <= c.maxnumber) number++;
    body.altcha = Buffer.from(JSON.stringify({ ...c, number })).toString('base64');
    assert.equal((await request('/api/auth/register', body)).status, 201);
    assert.equal((await request('/api/auth/register', { ...body, email: 'replay@example.invalid' })).status, 400);
    const user = await get("SELECT * FROM users WHERE email = 'customer@example.invalid'");
    assert.equal(user.daily_limit, 0);
    assert.equal(user.status, 'pending_verification');
    assert.equal((await request('/api/auth/login', body)).status, 403);
    const verification = await get('SELECT token FROM email_verifications');
    assert.equal((await request('/api/auth/confirm', { token: verification.token })).status, 200);
    assert.equal((await request('/api/auth/confirm', { token: verification.token })).status, 400);
    const login = await request('/api/auth/login', body);
    assert.equal(login.status, 200);
    const token = login.data.token;
    for (const route of ['/api/transcribe', '/api/transcribe/url', '/api/chat', '/api/translate', '/api/transcriptions/test/retry', '/api/transcriptions/test/enhance']) {
      assert.equal((await request(route, {}, token)).status, 402, route);
    }
    assert.equal((await request(`/api/admin/users/${user.id}/free-grant`, { granted: true }, token, 'PUT')).status, 403);
    const admin = await request('/api/auth/login', { email: 'admin@example.invalid', password: 'OnlyTest123!' });
    assert.equal((await request(`/api/admin/users/${user.id}/free-grant`, { granted: true }, admin.data.token, 'PUT')).status, 200);
    const account = await request('/api/account/subscription', undefined, token);
    assert.equal(account.status, 200);
    assert.equal(account.data.quota.limit, 3);
    assert.equal((await request(`/api/admin/users/${user.id}/free-grant`, { granted: false }, admin.data.token, 'PUT')).status, 200);
    assert.equal((await request('/api/transcribe', {}, token)).status, 402);
    const script = await fetch(`http://127.0.0.1:${port}/altcha.js`);
    assert.equal(script.status, 200);
    assert.match(await script.text(), /customElements/);
  } finally {
    const stopped = new Promise(resolve => child.once('exit', resolve));
    child.kill();
    if (child.exitCode === null) await stopped;
    if (db) await new Promise(resolve => db.close(resolve));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

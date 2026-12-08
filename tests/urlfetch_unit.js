// T-40: download de link — proxy residencial, ordem das tentativas, progresso
// e senha nunca exposta. Usa um yt-dlp falso (tests/fixtures/fake-yt-dlp.js).
// node --test tests/urlfetch_unit.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const fake = path.join(__dirname, 'fixtures', 'fake-yt-dlp.js');
const isWin = process.platform === 'win32';
const urlfetch = require('../services/urlfetch');

test('buildProxyUrl: senha do Apify vira grupo RESIDENTIAL; URL completa passa; lixo é recusado', () => {
  assert.strictEqual(urlfetch.buildProxyUrl('apify_proxy_abc123'), 'http://groups-RESIDENTIAL:apify_proxy_abc123@proxy.apify.com:8000');
  assert.strictEqual(urlfetch.buildProxyUrl('http://u:p@host:8000'), 'http://u:p@host:8000');
  assert.strictEqual(urlfetch.buildProxyUrl('socks5://u:p@h:1080'), 'socks5://u:p@h:1080');
  assert.strictEqual(urlfetch.buildProxyUrl('não é proxy!'), null);
  assert.strictEqual(urlfetch.buildProxyUrl(''), null);
});

test('redact esconde usuário e senha do proxy', () => {
  assert.strictEqual(urlfetch.redact('falhou em http://groups-RESIDENTIAL:segredo@proxy.apify.com:8000 ok'), 'falhou em http://***@proxy.apify.com:8000 ok');
});

test('planAttempts: YouTube vai pelo proxy (2x) e só depois cookies; outros sites tentam direto antes', () => {
  assert.deepStrictEqual(urlfetch.planAttempts('youtube', 'P', 'C').map(a => a.via), ['proxy', 'proxy', 'cookies']);
  assert.deepStrictEqual(urlfetch.planAttempts('youtube', null, null).map(a => a.via), ['direct']);
  assert.deepStrictEqual(urlfetch.planAttempts('vimeo', 'P', null).map(a => a.via), ['direct', 'proxy']);
});

test('formato pede só áudio de bitrate baixo', () => {
  assert.match(urlfetch.AUDIO_FORMAT, /^bestaudio\[abr<=80\]/);
});

test('download pelo proxy: progresso, título, via=proxy e arquivo de áudio', { skip: isWin && 'yt-dlp falso precisa de shebang (Linux/CI)' }, async () => {
  try { fs.chmodSync(fake, 0o755); } catch (_) { /* já executável no git */ }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-uf-'));
  const log = path.join(dir, 'calls.log');
  process.env.YTDLP_BIN = fake;
  process.env.FAKE_YTDLP_LOG = log;
  urlfetch.proxyProvider = async () => 'http://good:pw@proxy.example:8000';
  urlfetch.cookieProvider = async () => null;
  const seen = [];
  try {
    const r = await urlfetch.downloadFromUrl('https://www.youtube.com/watch?v=abc', dir, 50 * 1024 * 1024, p => seen.push(p));
    assert.strictEqual(r.via, 'proxy');
    assert.strictEqual(r.fileName, 'Vídeo de teste');
    assert.ok(r.filePath.endsWith('.webm'));
    assert.deepStrictEqual(seen, [25, 50, 99]);
    assert.ok(!fs.readdirSync(dir).some(f => f.endsWith('.info.json')), 'info.json removido');
    const calls = fs.readFileSync(log, 'utf8').trim().split('\n').map(JSON.parse);
    assert.strictEqual(calls.length, 1);
    assert.match(calls[0].format, /^bestaudio\[abr<=80\]/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('proxy bloqueado: tenta 2x, cai nos cookies e não vaza a senha', { skip: isWin && 'yt-dlp falso precisa de shebang (Linux/CI)' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-uf-'));
  const log = path.join(dir, 'calls.log');
  process.env.YTDLP_BIN = fake;
  process.env.FAKE_YTDLP_LOG = log;
  urlfetch.proxyProvider = async () => 'apify_proxy_SEGREDO';
  urlfetch.cookieProvider = async () => null;
  try {
    await assert.rejects(
      urlfetch.downloadFromUrl('https://www.youtube.com/watch?v=abc', dir, 1e8),
      (e) => /proxy residencial/.test(e.message) && !/SEGREDO/.test(e.message)
    );
    assert.strictEqual(fs.readFileSync(log, 'utf8').trim().split('\n').length, 2);
    assert.deepStrictEqual(fs.readdirSync(dir).filter(f => f !== 'calls.log'), [], 'sem sobras no disco');

    // Com cookies, a 3ª tentativa (cookies, sem proxy) resolve.
    fs.writeFileSync(log, '');
    urlfetch.cookieProvider = async () => '# Netscape HTTP Cookie File\n.youtube.com\tTRUE\t/\tTRUE\t1\tA\tB\n';
    const r = await urlfetch.downloadFromUrl('https://www.youtube.com/watch?v=abc', dir, 1e8);
    assert.strictEqual(r.via, 'cookies');
    const calls = fs.readFileSync(log, 'utf8').trim().split('\n').map(JSON.parse);
    assert.deepStrictEqual(calls.map(c => [!!c.proxy, c.cookies]), [[true, false], [true, false], [false, true]]);
    assert.ok(!fs.readdirSync(dir).some(f => f.endsWith('.cookies.txt')), 'cookies temporários apagados');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('vídeo privado não insiste em outras rotas', { skip: isWin && 'yt-dlp falso precisa de shebang (Linux/CI)' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-uf-'));
  const log = path.join(dir, 'calls.log');
  process.env.YTDLP_BIN = fake;
  process.env.FAKE_YTDLP_LOG = log;
  urlfetch.proxyProvider = async () => 'http://good:pw@proxy.example:8000';
  urlfetch.cookieProvider = async () => null;
  try {
    await assert.rejects(urlfetch.downloadFromUrl('https://www.youtube.com/watch?v=private', dir, 1e8), /privado/);
    assert.strictEqual(fs.readFileSync(log, 'utf8').trim().split('\n').length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('senha do proxy recusada (407) vira mensagem clara, sem a senha', { skip: isWin && 'yt-dlp falso precisa de shebang (Linux/CI)' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-uf-'));
  process.env.YTDLP_BIN = fake;
  process.env.FAKE_YTDLP_LOG = path.join(dir, 'calls.log');
  urlfetch.proxyProvider = async () => 'http://badauth:SEGREDO@proxy.example:8000';
  urlfetch.cookieProvider = async () => null;
  try {
    await assert.rejects(urlfetch.downloadFromUrl('https://www.youtube.com/watch?v=abc', dir, 1e8),
      (e) => /recusou a autenticação \(407\)/.test(e.message) && !/SEGREDO/.test(e.message));
    const check = await urlfetch.checkYoutubeAccess('https://www.youtube.com/watch?v=abc', dir);
    assert.strictEqual(check.ok, false);
    assert.strictEqual(check.proxy_auth, true);
    assert.ok(!JSON.stringify(check).includes('SEGREDO'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('Apify: cada tentativa fixa uma sessão (mesmo IP no download, IP novo na próxima)', () => {
  const a = urlfetch.planAttempts('youtube', 'http://groups-RESIDENTIAL:pw@proxy.apify.com:8000', null);
  const users = a.map(x => new URL(x.proxy).username);
  assert.ok(users.every(u => /^groups-RESIDENTIAL,session-falou[a-z0-9]+$/.test(u)), users.join(' '));
  assert.notStrictEqual(users[0], users[1]);
  const other = urlfetch.planAttempts('youtube', 'http://u:p@outro.proxy:8000', null);
  assert.strictEqual(other[0].proxy, 'http://u:p@outro.proxy:8000');
});

test('grupo de proxy recusado pela Apify (403) vira mensagem que manda usar RESIDENTIAL', { skip: isWin && 'yt-dlp falso precisa de shebang (Linux/CI)' }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'falou-uf-'));
  process.env.YTDLP_BIN = fake;
  process.env.FAKE_YTDLP_LOG = path.join(dir, 'calls.log');
  urlfetch.proxyProvider = async () => 'http://groups-forbidden:SEGREDO@proxy.apify.com:8000';
  urlfetch.cookieProvider = async () => null;
  try {
    const check = await urlfetch.checkYoutubeAccess('https://www.youtube.com/watch?v=abc', dir);
    assert.strictEqual(check.proxy_forbidden, true);
    assert.match(check.error, /RESIDENTIAL/);
    assert.ok(!JSON.stringify(check).includes('SEGREDO'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

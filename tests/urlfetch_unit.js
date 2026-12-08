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

test('Apify: cada tentativa fixa uma sessão (mesmo IP no download, IP novo na próxima)', () => {
  const a = urlfetch.planAttempts('youtube', 'http://groups-RESIDENTIAL:pw@proxy.apify.com:8000', null);
  const users = a.map(x => new URL(x.proxy).username);
  assert.ok(users.every(u => /^groups-RESIDENTIAL,session-falou[a-z0-9]+$/.test(u)), users.join(' '));
  assert.notStrictEqual(users[0], users[1]);
  const other = urlfetch.planAttempts('youtube', 'http://u:p@outro.proxy:8000', null);
  assert.strictEqual(other[0].proxy, 'http://u:p@outro.proxy:8000');
});

test('link do YouTube é recusado com instrução para enviar o arquivo (08/12/2026)', async () => {
  for (const u of ['https://www.youtube.com/watch?v=a266oQWv7FQ', 'https://youtu.be/a266oQWv7FQ', 'https://m.youtube.com/watch?v=x']) {
    const c = urlfetch.classifyUrl(u);
    assert.match(c.error || '', /YouTube não são aceitos.*envie o arquivo/);
    await assert.rejects(urlfetch.downloadFromUrl(u, os.tmpdir(), 1e6), (e) => e.statusHint === 400);
  }
  assert.strictEqual(urlfetch.classifyUrl('https://vimeo.com/123').kind, 'vimeo');
  assert.strictEqual(urlfetch.classifyUrl('https://exemplo.com/a.mp3').kind, 'direct');
});

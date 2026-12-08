const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const requests = [], downloads = [], errors = [];
let status = 200, timestamps = true;
const context = {
  console,
  localStorage: { getItem() { return null; } },
  window: { addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) },
  document: {
    addEventListener() {},
    getElementById: () => ({ checked: timestamps }),
    body: { appendChild() {} },
    createElement: () => ({ click() { downloads.push(this.download); }, remove() {} })
  },
  URL: { createObjectURL: () => 'blob:test', revokeObjectURL() {} },
  setTimeout: fn => fn(),
  fetch: async (url, options) => {
    requests.push({ url, options });
    return { ok: status === 200, status, headers: { get: () => '' },
      blob: async () => Buffer.from('test'), json: async () => ({ error: 'Sessão expirada' }) };
  }
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8'), context);
context.uiToast = message => errors.push(message);
vm.runInContext("state.token = 'test-token'; state.activeTranscription = { id: 't1', file_name: 'Reunião.ogg' };", context);
(async () => {
  for (const format of ['txt', 'pdf', 'srt', 'docx', 'vtt']) {
    await context.exportCurrentFile(format);
    assert.equal(requests.at(-1).options.headers.Authorization, 'Bearer test-token');
    assert.equal(requests.at(-1).url, `/api/export/t1/${format}?timestamps=true`);
    assert.equal(downloads.at(-1), `Reunião.${format}`);
  }
  timestamps = false;
  await context.exportCurrentFile('txt');
  assert.match(requests.at(-1).url, /timestamps=false$/);
  status = 401;
  await context.exportCurrentFile('pdf');
  assert.equal(downloads.length, 6);
  assert.match(errors[0], /Sessão expirada/);
  vm.runInContext('state.activeTranscription = null', context);
  await context.exportCurrentFile('txt');
  assert.equal(requests.length, 7);
  console.log('PASS: 5 formatos autenticados, timestamps, erro 401 sem download, ausência de seleção');
})().catch(error => { console.error(error); process.exitCode = 1; });

// E2E das correções de dez/2026 contra uma instância DESCARTÁVEL (mock de IA).
// Uso: BASE=http://host:3000 ADMIN_EMAIL=... ADMIN_PASSWORD=... VIDEO=/caminho.mp4 node tests/e2e_fixes.js
// Nunca apontar para produção: cria transcrições, termos de dicionário e cookies falsos.
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE || 'http://127.0.0.1:3000';
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); };

async function api(method, url, { token, json, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  let body;
  if (json !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
  if (form) body = form;
  const res = await fetch(BASE + url, { method, headers, body });
  let data = null;
  try { data = await res.json(); } catch (_) {}
  return { status: res.status, data };
}

async function waitDone(token, id, maxSec = 180) {
  for (let i = 0; i < maxSec / 2; i++) {
    const r = await api('GET', `/api/transcriptions/${id}`, { token });
    if (['completed', 'failed', 'completed_with_errors'].includes(r.data && r.data.status)) return r.data;
    await new Promise(r => setTimeout(r, 2000));
  }
  return null;
}

async function upload(token, filePath, name) {
  const form = new FormData();
  form.append('files', new Blob([fs.readFileSync(filePath)]), name || path.basename(filePath));
  form.append('language', 'pt');
  form.append('mode', 'max');
  return api('POST', '/api/transcribe', { token, form });
}

(async () => {
  const login = await api('POST', '/api/auth/login', { json: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD } });
  check('login admin', login.status === 200 && login.data.token);
  const token = login.data.token;

  // 1. Upload do MP4 (vídeo) → fila → concluído
  const up = await upload(token, process.env.VIDEO, 'Need For Speed Rivals Intro.mp4');
  check('upload de vídeo MP4 aceito (202)', up.status === 202, JSON.stringify(up.data).slice(0, 160));
  const job = up.data && up.data.data && up.data.data[0];
  const done = job ? await waitDone(token, job.id) : null;
  check('vídeo MP4 transcrito (completed)', done && done.status === 'completed', done ? `${done.status} ${done.error_message || ''} segs=${(done.segments || []).length}` : 'timeout');

  // 2. Edição: PUT com segmentos
  if (done && done.segments && done.segments.length) {
    const edits = done.segments.map((s, i) => ({ id: s.id, text: i === 0 ? 'faloo ai testa a edição' : s.text }));
    const put = await api('PUT', `/api/transcriptions/${done.id}`, { token, json: { segments: edits } });
    check('editar e salvar segmentos', put.status === 200 && put.data.segments[0].text === 'faloo ai testa a edição', String(put.status));

    // 3. Correção rápida + dicionário
    const rep = await api('POST', `/api/transcriptions/${done.id}/replace`, { token, json: { find: 'faloo ai', replace: 'Falou.ai', save_to_dictionary: true } });
    check('corrigir palavra em toda a transcrição', rep.status === 200 && rep.data.replaced >= 1 && /Falou\.ai testa/.test(rep.data.segments[0].text), JSON.stringify(rep.data).slice(0, 140));
    const mine = await api('GET', '/api/glossary/mine', { token });
    check('correção entrou no dicionário pessoal', mine.status === 200 && mine.data.some(t => t.wrong === 'faloo ai' && t.correct === 'Falou.ai'));

    // 4. Aplicar dicionário numa transcrição existente
    await api('POST', '/api/glossary/mine', { token, json: { wrong: 'edição', correct: 'EDIÇÃO-OK' } });
    const ap = await api('POST', `/api/transcriptions/${done.id}/apply-dictionary`, { token });
    check('aplicar dicionário (termo acentuado)', ap.status === 200 && ap.data.replaced >= 1 && /EDIÇÃO-OK/.test(ap.data.raw_text), JSON.stringify(ap.data).slice(0, 120));
  }

  // 5. Nova transcrição já sai corrigida pelo dicionário (mock devolve texto fixo)
  const sample = (done && done.segments && done.segments[1] && done.segments[1].text) || '';
  const firstWord = (sample.match(/[\p{L}]{4,}/u) || [])[0];
  if (firstWord) {
    await api('POST', '/api/glossary/mine', { token, json: { wrong: firstWord, correct: 'PALAVRA-CORRIGIDA' } });
    const up2 = await upload(token, process.env.VIDEO, 'segundo.mp4');
    const d2 = await waitDone(token, up2.data.data[0].id);
    check('dicionário aplicado automaticamente na nova transcrição', d2 && /PALAVRA-CORRIGIDA/.test(d2.raw_text || ''), `termo="${firstWord}"`);
  }

  // 6. YouTube sem cookies → mensagem clara; retry não manda /app ao ffmpeg
  const yt = await api('POST', '/api/transcribe/url', { token, json: { url: 'https://www.youtube.com/watch?v=a266oQWv7FQ', language: 'pt', mode: 'max' } });
  const ytRow = yt.data && yt.data.data && yt.data.data[0];
  // T-40: a importação roda em segundo plano — responde na hora com stage 'downloading'.
  check('link responde na hora (importação em segundo plano)', yt.status === 202 && ytRow && ytRow.status === 'processing' && ytRow.stage === 'downloading', JSON.stringify(yt.data).slice(0, 160));
  const waitFinal = async (id) => {
    for (let i = 0; i < 90; i++) {
      const s = await api('GET', `/api/transcriptions/${id}/status`, { token });
      if (s.data && ['failed', 'pending', 'completed'].includes(s.data.status)) return s.data;
      await new Promise(r => setTimeout(r, 2000));
    }
    return null;
  };
  if (ytRow) {
    const fin = await waitFinal(ytRow.id);
    check('YouTube bloqueado vira erro explicativo', fin && fin.status === 'failed' && /proxy|anti-robô/i.test(fin.error_message || ''), (fin && fin.error_message || 'timeout').slice(0, 160));
    const rt = await api('POST', `/api/transcriptions/${ytRow.id}/retry`, { token });
    check('tentar de novo em link: baixa de novo em segundo plano', rt.status === 200 && rt.data.redownloading === true, `${rt.status} ${JSON.stringify(rt.data).slice(0, 100)}`);
    const fin2 = await waitFinal(ytRow.id);
    check('retry termina com erro claro (sem ffmpeg em /app)', fin2 && fin2.status === 'failed' && !/\/app/.test(fin2.error_message || ''), (fin2 && fin2.error_message || 'timeout').slice(0, 120));
  }

  // 6b. Proxy residencial: validação, cifragem, não vazamento da senha
  const badProxy = await api('PUT', '/api/admin/youtube-proxy', { token, json: { proxy: 'não é proxy!' } });
  check('proxy inválido recusado (400)', badProxy.status === 400);
  const okProxy = await api('PUT', '/api/admin/youtube-proxy', { token, json: { proxy: 'apify_proxy_SENHAFALSA123' } });
  check('senha do Apify vira proxy residencial', okProxy.status === 200 && okProxy.data.configured === true && okProxy.data.provider === 'apify', JSON.stringify(okProxy.data).slice(0, 160));
  const getProxy = await api('GET', '/api/admin/youtube-proxy', { token });
  const pubP = await api('GET', '/api/settings');
  const admP = await api('GET', '/api/admin/settings', { token });
  check('senha do proxy não vaza', ![getProxy.data, pubP.data, admP.data].some(d => JSON.stringify(d).includes('SENHAFALSA') || JSON.stringify(d).includes('youtube_proxy')));
  const testP = await api('POST', '/api/admin/youtube-cookies/test', { token, json: {} });
  check('teste com proxy falso responde sem vazar a senha', testP.status === 200 && testP.data.ok === false && testP.data.proxy === true && !JSON.stringify(testP.data).includes('SENHAFALSA'), JSON.stringify(testP.data).slice(0, 200));
  await api('DELETE', '/api/admin/youtube-proxy', { token });

  // 7. Cookies do YouTube: validação, cifragem e não vazamento
  const bad = await api('PUT', '/api/admin/youtube-cookies', { token, json: { cookies: 'qualquer coisa' } });
  check('cookies inválidos recusados (400)', bad.status === 400);
  const fake = '# Netscape HTTP Cookie File\n.youtube.com\tTRUE\t/\tTRUE\t1999999999\tPREF\tf6=40000000\n';
  const ok = await api('PUT', '/api/admin/youtube-cookies', { token, json: { cookies: fake } });
  check('cookies válidos salvos', ok.status === 200 && ok.data.configured === true);
  const pub = await api('GET', '/api/settings');
  const adm = await api('GET', '/api/admin/settings', { token });
  check('cookies não vazam em /api/settings nem /api/admin/settings', !JSON.stringify(pub.data).includes('youtube_cookies') && !JSON.stringify(adm.data).includes('youtube_cookies'));
  const test = await api('POST', '/api/admin/youtube-cookies/test', { token, json: {} });
  check('teste de cookies responde com diagnóstico', test.status === 200 && typeof test.data.ok === 'boolean' && test.data.cookies === true && test.data.via === 'cookies', JSON.stringify(test.data).slice(0, 160));
  await api('DELETE', '/api/admin/youtube-cookies', { token });

  // 8. Aprimoramento com JEV (mock): roda e registra o veredicto do juiz
  if (done) {
    const en = await api('POST', `/api/transcriptions/${done.id}/enhance`, { token, json: {} });
    check('aprimorar com JEV (juiz) responde', en.status === 200 && en.data.analysis && en.data.analysis.judge, `${en.status} ${JSON.stringify(en.data).slice(0, 160)}`);
  }

  const failed = results.filter(r => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} PASS`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

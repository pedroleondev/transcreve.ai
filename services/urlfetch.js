// T-11: download de mídia a partir de URL — YouTube/Vimeo via yt-dlp (binário
// no container) e links diretos de arquivo (.mp3/.mp4/.wav/…) via fetch HTTP.
//
// Honestidade (regra do projeto): falha de download vira erro explícito com a
// causa (link privado/removido/dominio sem suporte) — nunca texto inventado.
//
// SSRF: em producao (NODE_ENV=production), URLs cujo host é privado/loopback
// sao recusadas. Fora de producao, liberado de proposito — e assim a suite de
// testes usa um mock HTTP local (aceite T-11: sem chamar YouTube de verdade).

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const { spawn } = require('child_process');

const DIRECT_MEDIA_EXT = [
  '.mp3', '.m4a', '.wav', '.ogg', '.opus', '.flac', '.aac', '.wma',
  '.mp4', '.mkv', '.mov', '.avi', '.webm', '.wmv', '.mpeg', '.mpg', '.3gp', '.m4v'
];

const isProduction = process.env.NODE_ENV === 'production';
// Anti-SSRF: hosts privados/loopback recusados em producao. Escape hatch
// documentado (ALLOW_PRIVATE_DOWNLOADS=true) para self-host local/LAN — e
// assim a suite testa com um mock HTTP em 127.0.0.1 sem tocar no YouTube.
const allowPrivateHosts = !isProduction || process.env.ALLOW_PRIVATE_DOWNLOADS === 'true';

// Hosts privados/loopback: recusados SOMENTE em producao (anti-SSRF).
function isPrivateHost(hostname) {
  const h = String(hostname).toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h === '0.0.0.0' || h === '::1' || h === '[::1]') return true;
  if (/^127\./.test(h)) return true;
  if (/^10\./.test(h)) return true;
  if (/^192\.168\./.test(h)) return true;
  if (/^169\.254\./.test(h)) return true;
  if (/^172\.(1[6-9]|2[0-9]|3[01])\./.test(h)) return true;
  return false;
}

// classifica a URL: 'youtube' | 'vimeo' | 'direct' | { error }
function classifyUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch (_) {
    return { error: 'URL inválida. Cole um link completo, começando com http:// ou https://.' };
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    return { error: 'Só aceitamos links http:// ou https://.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (!allowPrivateHosts && isPrivateHost(host)) {
    return { error: 'Este endereço não é permitido.' };
  }
  const isYoutube = host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com' || host === 'youtu.be' || host === 'music.youtube.com';
  const isVimeo = host === 'vimeo.com' || host === 'www.vimeo.com';
  // 08/12/2026: o YouTube bloqueia o IP do servidor (v4 e v6) — decisão do dono:
  // link do YouTube não é mais aceito; o usuário baixa o vídeo e envia o arquivo.
  if (isYoutube) return { error: 'Links do YouTube não são aceitos. Baixe o vídeo (ou só o áudio) e envie o arquivo: o Falou.ai extrai o áudio e transcreve.' };
  if (isVimeo) return { kind: 'vimeo' };
  const ext = path.extname(parsed.pathname).toLowerCase();
  if (DIRECT_MEDIA_EXT.includes(ext)) return { kind: 'direct', ext };
  return {
    error: 'Domínio não suportado. Use um link do Vimeo ou um link direto de arquivo de áudio/vídeo (.mp3, .mp4, .wav, .ogg…).'
  };
}

function followGet(url, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const req = client.get(url, { headers: { 'User-Agent': 'Falou.ai/1.0' } }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
        res.resume();
        const next = new URL(res.headers.location, url).toString();
        followGet(next, redirectsLeft - 1).then(resolve, reject);
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`O servidor respondeu HTTP ${res.statusCode} para o link.`));
        return;
      }
      resolve(res);
    });
    req.on('error', reject);
    req.setTimeout(120000, () => req.destroy(new Error('Tempo esgotado ao baixar o link.')));
  });
}

// Baixa link direto de arquivo, abortando se passar de maxBytes.
async function downloadDirect(url, destPath, maxBytes, onProgress) {
  const res = await followGet(url);
  const nameFromUrl = decodeURIComponent(path.basename(new URL(url).pathname) || 'arquivo-do-link');
  const total = Number(res.headers['content-length']) || 0;
  let received = 0;
  const out = fs.createWriteStream(destPath);
  try {
    await new Promise((resolve, reject) => {
      res.on('data', (chunk) => {
        received += chunk.length;
        if (received > maxBytes) {
          reject(new Error(`O arquivo do link é maior que o limite de ${Math.round(maxBytes / (1024 * 1024))} MB.`));
          return;
        }
        out.write(chunk);
        if (onProgress && total) onProgress(Math.min(99, Math.floor((received / total) * 100)));
      });
      res.on('end', resolve);
      res.on('error', reject);
      out.on('error', reject);
    });
  } finally {
    out.end();
  }
  return { fileName: nameFromUrl, size: received };
}

// T-40 — YouTube sem cookies. O YouTube bloqueia IP de datacenter ("Sign in to
// confirm you're not a bot"). Caminho principal (igual ao do mercado): baixar
// SÓ O ÁUDIO por um proxy residencial (Apify Proxy, grupo RESIDENTIAL). Cookies
// de conta logada viram plano B opcional do admin. O proxy vem do painel admin
// (cifrado, via proxyProvider) ou do env YTDLP_PROXY.
const BOT_CHECK = /confirm you.?re not a bot|sign in to confirm/i;
// Senha errada ou sem saldo no provedor do proxy (HTTP 407 no túnel).
const PROXY_AUTH = /\b407\b|Proxy Authentication/i;
const PROXY_AUTH_MSG = 'O proxy recusou a autenticação (407): confira a senha e o saldo do proxy residencial em Admin → YouTube (na Apify: Proxy → Connection).';
// Túnel recusado (403): o grupo do proxy não pode acessar o site (ex.: grupo
// de datacenter da Apify para o YouTube) ou o plano não inclui o grupo.
const PROXY_FORBIDDEN = /Tunnel connection failed: 403|CONNECT tunnel failed, response 403/i;
const PROXY_FORBIDDEN_MSG = 'O provedor do proxy recusou o acesso ao YouTube (403): o grupo de proxy configurado não serve para o YouTube ou não está no seu plano. Use o grupo RESIDENTIAL (na Apify: Proxy → Residential) em Admin → YouTube.';
function proxyConfigError(text) {
  if (PROXY_AUTH.test(text)) return PROXY_AUTH_MSG;
  if (PROXY_FORBIDDEN.test(text)) return PROXY_FORBIDDEN_MSG;
  return null;
}

// Áudio ~50–80 kbps basta para o Whisper (que reamostra para 16 kHz mono) e
// corta a banda do proxy: ~0,5 MB por minuto em vez de vídeo inteiro.
const AUDIO_FORMAT = 'bestaudio[abr<=80]/worstaudio/bestaudio/best';

function cookieProviderFn() { return module.exports.cookieProvider; }
function proxyProviderFn() { return module.exports.proxyProvider; }

// Aceita URL completa (http://user:pass@host:port) ou só a senha do Apify Proxy.
function buildProxyUrl(raw) {
  const v = String(raw || '').trim();
  if (!v) return null;
  if (/^(https?|socks5h?):\/\//i.test(v)) return v;
  if (/^[\w-]{6,200}$/.test(v)) return `http://groups-RESIDENTIAL:${v}@proxy.apify.com:8000`;
  return null;
}

// Apify Proxy rotaciona o IP a cada conexão; o YouTube amarra a URL do áudio
// ao IP que pediu os metadados (outro IP = 403 no download). Cada tentativa
// fixa uma sessão (`,session-<id>` no usuário) — mesmo IP do início ao fim, e
// a próxima tentativa ganha um IP novo.
function withProxySession(proxyUrl) {
  try {
    const u = new URL(proxyUrl);
    if (!/(^|\.)proxy\.apify\.com$/i.test(u.hostname) || /session-/.test(decodeURIComponent(u.username))) return proxyUrl;
    const sid = 'falou' + Math.random().toString(36).slice(2, 12);
    u.username = u.username + ',session-' + sid;
    return u.toString().replace(/\/$/, '');
  } catch (_) { return proxyUrl; }
}

// Nunca expor a senha do proxy em mensagens/logs.
function redact(text) {
  return String(text || '').replace(/(\/\/)[^\s/@]+@/g, '$1***@');
}

async function resolveProxy() {
  const provider = proxyProviderFn();
  let raw = '';
  try { raw = provider ? String((await provider()) || '') : ''; } catch (_) { raw = ''; }
  return buildProxyUrl(raw) || buildProxyUrl(process.env.YTDLP_PROXY);
}

async function prepareCookies(destPrefix) {
  const provider = cookieProviderFn();
  let text = '';
  try { text = provider ? String((await provider()) || '') : ''; } catch (_) { text = ''; }
  if (!text.trim() && process.env.YTDLP_COOKIES_FILE && fs.existsSync(process.env.YTDLP_COOKIES_FILE)) {
    text = fs.readFileSync(process.env.YTDLP_COOKIES_FILE, 'utf8');
  }
  if (!text.trim()) return null;
  const file = destPrefix + '.cookies.txt';
  await fs.promises.writeFile(file, text, { mode: 0o600 });
  return file;
}

// Ordem das tentativas. YouTube: proxy (2x — cada conexão sai por um IP
// residencial novo) → cookies → direto. Outros sites: direto → proxy.
function planAttempts(kind, proxy, cookiesFile) {
  const attempts = [];
  if (kind === 'youtube') {
    if (proxy) attempts.push({ via: 'proxy', proxy: withProxySession(proxy) }, { via: 'proxy', proxy: withProxySession(proxy) });
    if (cookiesFile) attempts.push({ via: 'cookies', cookiesFile });
    if (!attempts.length) attempts.push({ via: 'direct' });
  } else {
    attempts.push({ via: 'direct' });
    if (proxy) attempts.push({ via: 'proxy', proxy: withProxySession(proxy) });
  }
  return attempts;
}

async function downloadWithYtDlp(url, kind, destPrefix, maxBytes, onProgress) {
  const proxy = await resolveProxy();
  const cookiesFile = await prepareCookies(destPrefix);
  const attempts = planAttempts(kind, proxy, cookiesFile);
  let lastError;
  try {
    for (const attempt of attempts) {
      try {
        await runYtDlp(url, destPrefix, maxBytes, attempt, onProgress);
        return attempt.via;
      } catch (e) {
        lastError = e;
        // Erro definitivo do vídeo (privado, removido…) não melhora com outra rota.
        if (e.permanent) break;
        await removeLeftovers(destPrefix);
      }
    }
  } finally {
    if (cookiesFile) await fs.promises.unlink(cookiesFile).catch(() => {});
  }
  if (lastError && lastError.botCheck) {
    lastError.message = proxy
      ? 'O YouTube recusou o download mesmo pelo proxy residencial. Tente de novo em alguns minutos; se continuar, o administrador deve conferir o saldo/senha do proxy em Admin → YouTube. Enquanto isso, baixe o vídeo e envie o arquivo.'
      : 'O YouTube bloqueou o download a partir do servidor (verificação anti-robô). O administrador precisa configurar o proxy residencial em Admin → YouTube. Enquanto isso, baixe o vídeo e envie o arquivo.';
  }
  throw lastError;
}

async function removeLeftovers(destPrefix) {
  const dir = path.dirname(destPrefix);
  const base = path.basename(destPrefix) + '.';
  const leftovers = fs.readdirSync(dir).filter(f => f.startsWith(base) && !f.endsWith('.cookies.txt'));
  await Promise.all(leftovers.map(f => fs.promises.unlink(path.join(dir, f)).catch(() => {})));
}

function runYtDlp(url, destPrefix, maxBytes, attempt, onProgress) {
  return new Promise((resolve, reject) => {
    const args = [
      '--no-playlist', '--no-warnings', '--newline',
      '--progress-template', 'download:FALOU %(progress.downloaded_bytes)s %(progress.total_bytes)s %(progress.total_bytes_estimate)s',
      '-f', AUDIO_FORMAT,
      '--max-filesize', String(maxBytes),
      '--write-info-json', '--no-clean-info-json',
      // yt-dlp recente precisa de um runtime JS para os desafios do YouTube;
      // o Node da imagem serve.
      '--js-runtimes', 'node',
      '--socket-timeout', '30', '--retries', '3',
      '-o', destPrefix + '.%(ext)s'
    ];
    if (attempt.cookiesFile) args.push('--cookies', attempt.cookiesFile);
    if (attempt.proxy) args.push('--proxy', attempt.proxy);
    args.push(url);
    const child = spawn(process.env.YTDLP_BIN || 'yt-dlp', args, { timeout: 1800000 });
    let stderrTail = '';
    let stdoutBuf = '';
    let lastPct = -1;
    child.stdout.on('data', (d) => {
      stdoutBuf += d.toString();
      const lines = stdoutBuf.split('\n');
      stdoutBuf = lines.pop();
      for (const line of lines) {
        const m = line.match(/^FALOU (\d+) (\S+) (\S+)/);
        if (!m || !onProgress) continue;
        const total = Number(m[2]) || Number(m[3]) || 0;
        if (!total) continue;
        const pct = Math.min(99, Math.floor((Number(m[1]) / total) * 100));
        if (pct !== lastPct) { lastPct = pct; onProgress(pct); }
      }
    });
    child.stderr.on('data', (d) => { stderrTail = (stderrTail + d.toString()).slice(-800); });
    child.on('error', (err) => {
      if (err.code === 'ENOENT') {
        reject(Object.assign(new Error('O componente de download (yt-dlp) não está instalado no servidor. Fale com o administrador.'), { permanent: true }));
        return;
      }
      reject(new Error(`Falha ao iniciar o download: ${err.message}`));
    });
    child.on('close', (code) => {
      if (code === 0) { resolve(); return; }
      const tail = redact(stderrTail);
      const last = tail.split('\n').filter(Boolean).pop() || 'sem detalhes';
      if (BOT_CHECK.test(tail)) {
        reject(Object.assign(new Error('O YouTube bloqueou o download (verificação anti-robô).'), { botCheck: true }));
        return;
      }
      if (attempt.via === 'proxy' && proxyConfigError(tail)) {
        reject(new Error(proxyConfigError(tail)));
        return;
      }
      if (/private video|video unavailable|has been removed|copyright|age.?restrict|confirm your age|members.?only|not available in your country/i.test(tail)) {
        reject(Object.assign(new Error(`Download falhou (o vídeo é privado, foi removido ou tem restrição de idade/região). Detalhes: ${last}`), { permanent: true }));
        return;
      }
      if (/File is larger than max-filesize/i.test(tail)) {
        reject(Object.assign(new Error(`O áudio do link é maior que o limite de ${Math.round(maxBytes / (1024 * 1024))} MB.`), { permanent: true }));
        return;
      }
      reject(new Error(`Download falhou (não foi possível baixar o conteúdo do link${attempt.via === 'proxy' ? ' pelo proxy' : ''}). Detalhes: ${last}`));
    });
  });
}

// Ponto de entrada: baixa a URL para dentro de dir e devolve
// { filePath, fileName, size, via } com o arquivo final.
// onProgress(pct 0–99) é opcional (usado pela importação em segundo plano).
async function downloadFromUrl(rawUrl, dir, maxBytes, onProgress) {
  const cls = classifyUrl(rawUrl);
  if (cls.error) throw Object.assign(new Error(cls.error), { statusHint: 400 });
  const id = `url-${Date.now()}-${Math.round(Math.random() * 1e9)}`;

  if (cls.kind === 'direct') {
    const destPath = path.join(dir, id + cls.ext);
    try {
      const { fileName, size } = await downloadDirect(rawUrl, destPath, maxBytes, onProgress);
      return { filePath: destPath, fileName, size, via: 'direct' };
    } catch (e) {
      await fs.promises.unlink(destPath).catch(() => {});
      throw e;
    }
  }

  const destPrefix = path.join(dir, id);
  let via;
  try {
    via = await downloadWithYtDlp(rawUrl, cls.kind, destPrefix, maxBytes, onProgress);
  } catch (e) {
    // Sobras de download parcial (.part, .info.json) não ficam no disco.
    await removeLeftovers(destPrefix);
    throw e;
  }
  // yt-dlp grava <prefix>.<ext> + <prefix>.info.json — localiza o media real.
  const files = fs.readdirSync(dir).filter(f => f.startsWith(path.basename(destPrefix) + '.'));
  const media = files.find(f => !f.endsWith('.info.json') && !f.endsWith('.cookies.txt') && !f.endsWith('.part'));
  if (!media) throw new Error('O download não gerou um arquivo de mídia reconhecível.');
  let title = path.basename(media);
  try {
    const info = JSON.parse(fs.readFileSync(path.join(dir, files.find(f => f.endsWith('.info.json'))), 'utf8'));
    if (info.title) title = String(info.title).slice(0, 120);
  } catch (_) { /* sem título: usa o nome do arquivo */ }
  await Promise.all(files.filter(f => f.endsWith('.info.json')).map(f => fs.promises.unlink(path.join(dir, f)).catch(() => {})));
  const filePath = path.join(dir, media);
  return { filePath, fileName: title, size: fs.statSync(filePath).size, via };
}

// Teste do admin: só resolve o vídeo (--simulate), sem baixar mídia, seguindo
// a mesma ordem de tentativas do download real.
async function checkYoutubeAccess(url, tmpDir) {
  const prefix = path.join(tmpDir, `yt-check-${Date.now()}`);
  const proxy = await resolveProxy();
  const cookiesFile = await prepareCookies(prefix);
  const attempts = planAttempts('youtube', proxy, cookiesFile);
  let last = null;
  try {
    for (const attempt of attempts) {
      const started = Date.now();
      last = await new Promise((resolve) => {
        const args = ['--simulate', '--no-playlist', '--no-warnings', '--js-runtimes', 'node', '-f', AUDIO_FORMAT, '--print', 'title'];
        if (attempt.cookiesFile) args.push('--cookies', attempt.cookiesFile);
        if (attempt.proxy) args.push('--proxy', attempt.proxy);
        args.push(url);
        const child = spawn(process.env.YTDLP_BIN || 'yt-dlp', args, { timeout: 120000 });
        let out = ''; let err = '';
        child.stdout.on('data', d => { out += d; });
        child.stderr.on('data', d => { err = (err + d).slice(-600); });
        child.on('error', e => resolve({ ok: false, via: attempt.via, error: redact(e.message) }));
        child.on('close', code => resolve(code === 0
          ? { ok: true, via: attempt.via, title: out.trim().split('\n').pop(), ms: Date.now() - started }
          : (attempt.via === 'proxy' && proxyConfigError(err))
            ? { ok: false, via: attempt.via, bot_check: false, proxy_auth: PROXY_AUTH.test(err), proxy_forbidden: PROXY_FORBIDDEN.test(err), error: proxyConfigError(err) }
            : { ok: false, via: attempt.via, bot_check: BOT_CHECK.test(err), error: redact(err.split('\n').filter(Boolean).pop() || `yt-dlp saiu com código ${code}`) }));
      });
      if (last.ok) break;
    }
  } finally {
    if (cookiesFile) await fs.promises.unlink(cookiesFile).catch(() => {});
  }
  return { ...last, proxy: !!proxy, cookies: !!cookiesFile };
}

// cookieProvider / proxyProvider: () => Promise<string|null>, definidos pelo
// server.js (leem os valores cifrados das configurações do admin).
module.exports = {
  classifyUrl, downloadFromUrl, checkYoutubeAccess, DIRECT_MEDIA_EXT, BOT_CHECK,
  buildProxyUrl, redact, planAttempts, AUDIO_FORMAT,
  cookieProvider: null, proxyProvider: null
};

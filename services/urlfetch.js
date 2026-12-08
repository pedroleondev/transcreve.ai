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
  if (isYoutube || isVimeo) return { kind: isYoutube ? 'youtube' : 'vimeo' };
  const ext = path.extname(parsed.pathname).toLowerCase();
  if (DIRECT_MEDIA_EXT.includes(ext)) return { kind: 'direct', ext };
  return {
    error: 'Domínio não suportado. Use um link do YouTube ou Vimeo, ou um link direto de arquivo de áudio/vídeo (.mp3, .mp4, .wav, .ogg…).'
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
async function downloadDirect(url, destPath, maxBytes) {
  const res = await followGet(url);
  const nameFromUrl = decodeURIComponent(path.basename(new URL(url).pathname) || 'arquivo-do-link');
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

// O YouTube bloqueia IPs de datacenter ("Sign in to confirm you're not a bot").
// Saída: cookies de uma conta logada (formato Netscape, colados pelo admin no
// painel e guardados cifrados) e/ou proxy (YTDLP_PROXY). O yt-dlp reescreve o
// arquivo de cookies, então cada download usa uma cópia temporária.
const BOT_CHECK = /confirm you.?re not a bot|sign in to confirm/i;

function cookieProviderFn() { return module.exports.cookieProvider; }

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

// Baixa YouTube/Vimeo com yt-dlp (áudio de melhor qualidade; --no-playlist =
// uma URL = uma transcrição, conforme escopo da T-11).
async function downloadWithYtDlp(url, destPrefix, maxBytes) {
  const cookiesFile = await prepareCookies(destPrefix);
  try {
    await runYtDlp(url, destPrefix, maxBytes, cookiesFile);
  } finally {
    if (cookiesFile) await fs.promises.unlink(cookiesFile).catch(() => {});
  }
}

function runYtDlp(url, destPrefix, maxBytes, cookiesFile) {
  return new Promise((resolve, reject) => {
    const args = [
      '--no-playlist', '--no-progress', '--no-warnings',
      '-f', 'bestaudio/best',
      '--max-filesize', String(maxBytes),
      '--write-info-json', '--no-clean-info-json',
      // yt-dlp recente precisa de um runtime JS para os desafios do YouTube;
      // o Node da imagem serve.
      '--js-runtimes', 'node',
      '-o', destPrefix + '.%(ext)s'
    ];
    if (cookiesFile) args.push('--cookies', cookiesFile);
    if (process.env.YTDLP_PROXY) args.push('--proxy', process.env.YTDLP_PROXY);
    args.push(url);
    const child = spawn(process.env.YTDLP_BIN || 'yt-dlp', args, { timeout: 600000 });
    let stderrTail = '';
    child.stderr.on('data', (d) => { stderrTail = (stderrTail + d.toString()).slice(-800); });
    child.on('error', (err) => {
      if (err.code === 'ENOENT') {
        reject(new Error('O componente de download (yt-dlp) não está instalado no servidor. Fale com o administrador.'));
        return;
      }
      reject(new Error(`Falha ao iniciar o download: ${err.message}`));
    });
    child.on('close', (code) => {
      if (code !== 0) {
        if (BOT_CHECK.test(stderrTail)) {
          reject(new Error(cookiesFile
            ? 'O YouTube recusou o download mesmo com os cookies configurados (podem ter expirado). O administrador deve exportar cookies novos em Admin → YouTube. Enquanto isso, baixe o vídeo e envie o arquivo.'
            : 'O YouTube bloqueou o download a partir do servidor (verificação anti-robô). O administrador precisa configurar os cookies do YouTube em Admin → YouTube. Enquanto isso, baixe o vídeo e envie o arquivo.'));
          return;
        }
        const cause = /private|sign in|login|removed|unavailable|not available|copyright|age/i.test(stderrTail)
          ? 'o vídeo é privado, foi removido ou exige login/idade.'
          : 'não foi possível baixar o conteúdo do link.';
        reject(new Error(`Download falhou (${cause}) Detalhes: ${stderrTail.split('\n').filter(Boolean).pop() || 'sem detalhes'}`));
        return;
      }
      resolve();
    });
  });
}

// Ponto de entrada: baixa a URL para dentro de dir e devolve
// { filePath, fileName, size } com o arquivo final.
async function downloadFromUrl(rawUrl, dir, maxBytes) {
  const cls = classifyUrl(rawUrl);
  if (cls.error) throw Object.assign(new Error(cls.error), { statusHint: 400 });
  const id = `url-${Date.now()}-${Math.round(Math.random() * 1e9)}`;

  if (cls.kind === 'direct') {
    const destPath = path.join(dir, id + cls.ext);
    try {
      const { fileName, size } = await downloadDirect(rawUrl, destPath, maxBytes);
      return { filePath: destPath, fileName, size };
    } catch (e) {
      await fs.promises.unlink(destPath).catch(() => {});
      throw e;
    }
  }

  const destPrefix = path.join(dir, id);
  try {
    await downloadWithYtDlp(rawUrl, destPrefix, maxBytes);
  } catch (e) {
    // Sobras de download parcial (.part, .info.json) não ficam no disco.
    const leftovers = fs.readdirSync(dir).filter(f => f.startsWith(id + '.'));
    await Promise.all(leftovers.map(f => fs.promises.unlink(path.join(dir, f)).catch(() => {})));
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
  return { filePath, fileName: title, size: fs.statSync(filePath).size };
}

// Teste do admin: só resolve o vídeo (--simulate), sem baixar mídia.
async function checkYoutubeAccess(url, tmpDir) {
  const prefix = path.join(tmpDir, `yt-check-${Date.now()}`);
  const cookiesFile = await prepareCookies(prefix);
  try {
    return await new Promise((resolve) => {
      const args = ['--simulate', '--no-playlist', '--no-warnings', '--js-runtimes', 'node', '-f', 'bestaudio/best', '--print', 'title'];
      if (cookiesFile) args.push('--cookies', cookiesFile);
      if (process.env.YTDLP_PROXY) args.push('--proxy', process.env.YTDLP_PROXY);
      args.push(url);
      const child = spawn(process.env.YTDLP_BIN || 'yt-dlp', args, { timeout: 120000 });
      let out = ''; let err = '';
      child.stdout.on('data', d => { out += d; });
      child.stderr.on('data', d => { err = (err + d).slice(-600); });
      child.on('error', e => resolve({ ok: false, cookies: !!cookiesFile, error: e.message }));
      child.on('close', code => resolve(code === 0
        ? { ok: true, cookies: !!cookiesFile, title: out.trim().split('\n').pop() }
        : { ok: false, cookies: !!cookiesFile, bot_check: BOT_CHECK.test(err), error: err.split('\n').filter(Boolean).pop() || `yt-dlp saiu com código ${code}` }));
    });
  } finally {
    if (cookiesFile) await fs.promises.unlink(cookiesFile).catch(() => {});
  }
}

// cookieProvider: () => Promise<string|null>, definido pelo server.js (lê o
// valor cifrado das configurações do admin).
module.exports = { classifyUrl, downloadFromUrl, checkYoutubeAccess, DIRECT_MEDIA_EXT, cookieProvider: null, BOT_CHECK };

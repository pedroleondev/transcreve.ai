#!/usr/bin/env node
// yt-dlp falso para tests/urlfetch_unit.js (T-40). Comportamento:
// - sem --proxy contendo "good" → erro anti-robô (como o IP de datacenter);
// - URL com "private" → vídeo privado;
// - caso contrário grava <prefix>.webm + .info.json e imprime progresso.
const fs = require('fs');
const args = process.argv.slice(2);
const val = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : null; };
const url = args[args.length - 1];
const proxy = val('--proxy') || '';
const out = val('-o');
const log = process.env.FAKE_YTDLP_LOG;
if (log) fs.appendFileSync(log, JSON.stringify({ proxy, cookies: !!val('--cookies'), format: val('-f') }) + '\n');

if (/badauth/.test(proxy)) {
  process.stderr.write(`ERROR: Unable to connect to proxy ('Tunnel connection failed: 407 Proxy Authentication Required') ${proxy}
`);
  process.exit(1);
}
if (/forbidden/.test(proxy)) {
  process.stderr.write(`ERROR: [youtube] x: Unable to download API page: ('Unable to connect to proxy', OSError('Tunnel connection failed: 403 Forbidden'))
`);
  process.exit(1);
}
if (/private/.test(url)) {
  process.stderr.write('ERROR: [youtube] abc: Private video. Sign in if you\'ve been granted access to this video\n');
  process.exit(1);
}
if (!/good/.test(proxy) && !val('--cookies')) {
  process.stderr.write(`ERROR: [youtube] abc: Sign in to confirm you're not a bot. proxy=${proxy}\n`);
  process.exit(1);
}
const prefix = out.replace('.%(ext)s', '');
for (const n of [250000, 500000, 1000000]) process.stdout.write(`FALOU ${n} 1000000 NA\n`);
fs.writeFileSync(prefix + '.webm', Buffer.alloc(1000));
fs.writeFileSync(prefix + '.info.json', JSON.stringify({ title: 'Vídeo de teste' }));
process.exit(0);

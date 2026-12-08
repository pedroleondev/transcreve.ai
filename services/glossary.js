// T-37/T-38 — dicionário de correções: substituição determinística (custo zero).
//
// Fronteira de palavra com Unicode: o \b do JavaScript só conhece ASCII, então
// "ação", "você" ou "Itajaí" quebravam no meio. Aqui a fronteira é "não ter
// letra/número colado" (\p{L}\p{N} com a flag u).

const { allAsync, runAsync } = require('../db');

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function wordRegex(term) {
  return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(term)}(?![\\p{L}\\p{N}])`, 'giu');
}

// Mantém a caixa da ocorrência quando a correção é toda minúscula:
// "Faloo" -> "Falou", "FALOO" -> "FALOU". Correção com maiúscula própria
// ("OpenRouter") é respeitada como foi escrita.
function matchCase(found, correct) {
  if (correct !== correct.toLowerCase()) return correct;
  if (found.length > 1 && found === found.toUpperCase() && found !== found.toLowerCase()) return correct.toUpperCase();
  if (found[0] && found[0] === found[0].toUpperCase() && found[0] !== found[0].toLowerCase()) {
    return correct.charAt(0).toUpperCase() + correct.slice(1);
  }
  return correct;
}

// entries: [{ wrong, correct }]. Devolve { text, hits: Map(wrongLower -> n) }.
function applyGlossary(text, entries) {
  let out = String(text || '');
  const hits = new Map();
  const sorted = [...entries]
    .filter(e => e && String(e.wrong || '').trim() && String(e.correct || '').trim())
    .sort((a, b) => String(b.wrong).length - String(a.wrong).length);
  for (const { wrong, correct } of sorted) {
    const w = String(wrong).trim();
    const c = String(correct).trim();
    if (w.toLowerCase() === c.toLowerCase() && w === c) continue;
    let n = 0;
    out = out.replace(wordRegex(w), (found) => { n++; return matchCase(found, c); });
    if (n) hits.set(w.toLowerCase(), (hits.get(w.toLowerCase()) || 0) + n);
  }
  return { text: out, hits };
}

// Dicionário efetivo de um usuário: global (admin) + pessoal (prioridade).
async function loadUserGlossary(userId) {
  const globalTerms = await allAsync(`SELECT wrong, correct FROM glossary ORDER BY wrong`).catch(() => []);
  const userTerms = userId
    ? await allAsync(`SELECT id, wrong, correct FROM user_glossary WHERE user_id = ? ORDER BY wrong`, [userId]).catch(() => [])
    : [];
  const map = new Map();
  for (const g of globalTerms) map.set(String(g.wrong).trim().toLowerCase(), { wrong: g.wrong, correct: g.correct });
  for (const u of userTerms) map.set(String(u.wrong).trim().toLowerCase(), { id: u.id, wrong: u.wrong, correct: u.correct });
  return Array.from(map.values());
}

// Soma acertos nos termos pessoais (aprendizado: o que mais corrige sobe).
async function recordHits(entries, hits) {
  for (const e of entries) {
    if (!e.id) continue;
    const n = hits.get(String(e.wrong).trim().toLowerCase());
    if (n) await runAsync(`UPDATE user_glossary SET hit_count = hit_count + ? WHERE id = ?`, [n, e.id]).catch(() => {});
  }
}

async function upsertUserTerm(userId, wrong, correct) {
  const w = String(wrong || '').trim().toLowerCase();
  const c = String(correct || '').trim();
  if (!w || !c) throw Object.assign(new Error('Informe a palavra incorreta e a forma corrigida.'), { status: 400 });
  const existing = await allAsync(`SELECT id FROM user_glossary WHERE user_id = ? AND wrong = ?`, [userId, w]);
  if (existing.length) {
    await runAsync(`UPDATE user_glossary SET correct = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, [c, existing[0].id]);
    return { id: existing[0].id, created: false };
  }
  const id = require('crypto').randomUUID();
  await runAsync(`INSERT INTO user_glossary (id, user_id, wrong, correct, hit_count) VALUES (?, ?, ?, ?, 0)`, [id, userId, w, c]);
  return { id, created: true };
}

module.exports = { applyGlossary, loadUserGlossary, recordHits, upsertUserTerm, wordRegex };

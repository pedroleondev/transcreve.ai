// T-37/T-38: substituição do dicionário — fronteira de palavra com acentos.
// Roda sem banco: node --test tests/glossary_unit.js
const test = require('node:test');
const assert = require('node:assert');
const Module = require('module');

// Isola do banco: glossary.js só usa o db nas funções assíncronas.
const realLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === '../db' && parent && /glossary\.js$/.test(parent.filename)) return { allAsync: async () => [], runAsync: async () => {} };
  return realLoad.apply(this, arguments);
};
const { applyGlossary } = require('../services/glossary');

test('substitui palavra inteira, sem pegar pedaço de outra', () => {
  const { text, hits } = applyGlossary('amil e amilton falaram da Amil', [{ wrong: 'amil', correct: 'Amil' }]);
  assert.strictEqual(text, 'Amil e amilton falaram da Amil');
  assert.strictEqual(hits.get('amil'), 2);
});

test('respeita acentos como parte da palavra', () => {
  const { text } = applyGlossary('a açao e a ação; acao', [{ wrong: 'acao', correct: 'ação' }, { wrong: 'açao', correct: 'ação' }]);
  assert.strictEqual(text, 'a ação e a ação; ação');
});

test('mantém caixa da ocorrência quando a correção é minúscula', () => {
  const { text } = applyGlossary('Faloo e FALOO e faloo', [{ wrong: 'faloo', correct: 'falou' }]);
  assert.strictEqual(text, 'Falou e FALOU e falou');
});

test('expressão com espaço e prioridade da mais longa', () => {
  const { text } = applyGlossary('o falo ai é bom, falo sério', [{ wrong: 'falo', correct: 'falou' }, { wrong: 'falo ai', correct: 'Falou.ai' }]);
  assert.strictEqual(text, 'o Falou.ai é bom, falou sério');
});

test('caracteres especiais no termo não quebram a regex', () => {
  const { text } = applyGlossary('custo (r$) alto', [{ wrong: '(r$)', correct: '(R$)' }]);
  assert.strictEqual(text, 'custo (R$) alto');
});

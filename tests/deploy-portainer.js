const { test } = require('node:test');
const assert = require('node:assert/strict');
const { prepare } = require('../scripts/deploy-portainer');
const image = `ghcr.io/pedroleondev/falou-ai@sha256:${'a'.repeat(64)}`;
function fixture() {
  return { Type: 1, Env: Object.entries({ JWT_SECRET: 'test-jwt', APP_SECRET_KEY: 'x'.repeat(32), ADMIN_EMAIL: 'test@example.invalid', ADMIN_PASSWORD: 'test-only-password', FALOU_DB_PASSWORD: 'test:@/#$', SMTP_PASS: 'preserve-me' }).map(([name, value]) => ({ name, value })) };
}
test('preserva segredos e fixa a imagem exata sem alterar entrada', () => {
  const stack = fixture(); const before = structuredClone(stack);
  const payload = prepare(stack, image, 'stack');
  assert.deepEqual(stack, before);
  assert.equal(payload.Env.find(e => e.name === 'SMTP_PASS').value, 'preserve-me');
  assert.equal(payload.Env.find(e => e.name === 'FALOU_IMAGE').value, image);
  assert.equal(payload.Prune, true);
});
test('recusa variáveis vazias antes de enviar ao Portainer', () => {
  for (const key of ['JWT_SECRET', 'APP_SECRET_KEY', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'FALOU_DB_PASSWORD']) {
    const stack = fixture(); stack.Env.find(e => e.name === key).value = '';
    assert.throws(() => prepare(stack, image, 'stack'), new RegExp(key));
  }
});
test('recusa latest, outro registry e stacks incompatíveis', () => {
  assert.throws(() => prepare(fixture(), 'ghcr.io/pedroleondev/falou-ai:latest', 'stack'));
  assert.throws(() => prepare({ ...fixture(), Type: 2 }, image, 'stack'));
  assert.throws(() => prepare({ ...fixture(), GitConfig: { URL: 'https://example.invalid' } }, image, 'stack'));
});
test('valida comprimento de segredos e billing estrito', () => {
  const stack = fixture(); stack.Env.find(e => e.name === 'ADMIN_PASSWORD').value = 'short';
  assert.throws(() => prepare(stack, image, 'stack'));
  const billing = fixture(); billing.Env.push({ name: 'BILLING_STRICT', value: 'true' });
  assert.throws(() => prepare(billing, image, 'stack'), /ASAAS_WEBHOOK_TOKEN/);
});

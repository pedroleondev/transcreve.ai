// Atualiza somente a stack informada; segredos permanecem no Portainer.
const fs = require('node:fs');
const path = require('node:path');

function prepare(stack, image, content) {
  if (stack.Type !== 1 || stack.GitConfig?.URL) throw new Error('Use uma stack Swarm criada pelo editor/upload, sem GitOps concorrente.');
  if (!/^ghcr\.io\/pedroleondev\/falou-ai@sha256:[a-f0-9]{64}$/.test(image)) throw new Error('FALOU_IMAGE deve ser um digest publicado pelo build.');
  const env = new Map((stack.Env || []).map(e => [e.name, e.value]));
  for (const name of ['JWT_SECRET', 'APP_SECRET_KEY', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'FALOU_DB_PASSWORD']) {
    if (!env.get(name)?.trim()) throw new Error(`Preencha ${name} na stack antes do deploy.`);
  }
  if (env.get('APP_SECRET_KEY').length < 32 || env.get('ADMIN_PASSWORD').length < 8) throw new Error('APP_SECRET_KEY exige 32 caracteres; ADMIN_PASSWORD exige 8.');
  if (env.get('BILLING_STRICT') === 'true' && !env.get('ASAAS_WEBHOOK_TOKEN')) throw new Error('BILLING_STRICT exige ASAAS_WEBHOOK_TOKEN.');
  env.set('FALOU_IMAGE', image);
  return { StackFileContent: content, Env: [...env].map(([name, value]) => ({ name, value })), Prune: true, PullImage: true, RepullImageAndRedeploy: true };
}

async function main() {
  for (const name of ['PORTAINER_URL', 'PORTAINER_API_KEY', 'PORTAINER_STACK_ID', 'FALOU_IMAGE']) {
    if (!process.env[name]) throw new Error(`Variável ausente: ${name}`);
  }
  const base = new URL(process.env.PORTAINER_URL);
  if (base.protocol !== 'https:' || base.username || base.password) throw new Error('PORTAINER_URL exige HTTPS sem credenciais na URL.');
  const id = process.env.PORTAINER_STACK_ID;
  if (!/^[1-9]\d*$/.test(id)) throw new Error('PORTAINER_STACK_ID inválido.');
  const api = async (route, body) => {
    const response = await fetch(`${base.href.replace(/\/$/, '')}/api${route}`, {
      method: body ? 'PUT' : 'GET', redirect: 'error', signal: AbortSignal.timeout(120000),
      headers: { 'X-API-Key': process.env.PORTAINER_API_KEY, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    // Respostas de erro podem conter a stack interpolada: nunca imprimir.
    if (!response.ok) throw new Error(`Portainer HTTP ${response.status} (${body ? 'update' : 'consulta'}). Consulte os logs no servidor.`);
    return response.json();
  };
  const stack = await api(`/stacks/${id}`);
  if (stack.Name !== (process.env.PORTAINER_STACK_NAME || 'falou-ai')) throw new Error('Nome da stack não corresponde ao destino esperado.');
  const content = fs.readFileSync(path.join(__dirname, '../deploy/portainer-stack.yml'), 'utf8');
  const payload = prepare(stack, process.env.FALOU_IMAGE, content);
  await api(`/stacks/${id}?endpointId=${stack.EndpointId}`, payload);
  console.log('Stack enviada. Aguardando a versão publicada ficar ativa...');
  const prefix = `/endpoints/${stack.EndpointId}/docker`;
  const name = `${stack.Name}_falou_app`;
  for (let attempt = 0; attempt < 60; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    const services = await api(`${prefix}/services?filters=${encodeURIComponent(JSON.stringify({ name: [name] }))}`);
    const service = services.find(s => s.Spec.Name === name);
    if (!service) continue;
    const state = service.UpdateStatus?.State;
    if (['paused', 'rollback_started', 'rollback_paused', 'rollback_completed'].includes(state)) throw new Error(`Deploy não concluído: ${state}.`);
    if (service.Spec.TaskTemplate.ContainerSpec.Image !== process.env.FALOU_IMAGE) continue;
    const tasks = await api(`${prefix}/tasks?filters=${encodeURIComponent(JSON.stringify({ service: [service.ID], 'desired-state': ['running'] }))}`);
    if (!tasks.some(t => t.Status.State === 'running' && t.Spec.ContainerSpec.Image === process.env.FALOU_IMAGE)) continue;
    if (state && state !== 'completed') continue;
    const env = new Map(payload.Env.map(e => [e.name, e.value]));
    const domain = env.get('FALOU_DOMAIN') || 'falou-ai.pegazus.tech';
    if (!/^[a-zA-Z0-9.-]+$/.test(domain)) throw new Error('FALOU_DOMAIN inválido.');
    try {
      const health = await fetch(`https://${domain}/api/health`, { redirect: 'error', signal: AbortSignal.timeout(10000) });
      if (health.ok && (await health.json()).ok === true) {
        console.log('Deploy confirmado: digest correto no Swarm e HTTPS /api/health OK.');
        return;
      }
    } catch { /* O proxy pode ainda estar convergindo. */ }
  }
  throw new Error('Timeout aguardando convergência/saúde. Verifique a stack no Portainer.');
}

if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { prepare };

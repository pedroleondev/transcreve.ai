---
name: deploy
description: Publica uma mudança do Falou.ai em produção (falou-ai.pegazus.tech) e confirma que está no ar. Use sempre que terminar uma correção ou funcionalidade, quando o usuário pedir "manda pra produção", "faz o deploy", "sobe isso", ou para checar a versão em produção, logs do servidor ou fazer rollback.
---

# Deploy do Falou.ai

Produção = Swarm na KVM2 (acesso `ssh root@<IP da KVM2>`, chave já instalada
nesta máquina; o IP não fica no repositório público — está no histórico local
de `~/.ssh/known_hosts` e na memória do projeto). Domínio: https://falou-ai.pegazus.tech

## Como o deploy acontece (não há passo manual)

```
commit na main ─► git push ─► GitHub Actions "ci" (sintaxe + testes + build)
                                   │ verde
servidor: timer falou-deploy (1 min) ─► espera CI verde ─► docker build falou-ai:<sha>
  ─► smoke test ─► pg_dump ─► docker service update (rollback se a saúde falhar)
  ─► confere /api/health com "version":"<sha>"
```

Leva ~3–5 min do push até estar no ar. CI vermelha não implanta.

## Passos

1. **Testar antes**: `node --check` nos arquivos tocados e
   `node --test tests/glossary_unit.js tests/registration.js tests/export_download.js tests/secrets.js`.
   Mudança de comportamento: rodar `tests/e2e_fixes.js` numa instância descartável
   no servidor (ver "Teste descartável" abaixo), nunca contra produção.
2. **Docs no mesmo commit** (regra do AGENTS.md): `docs/TASKS.md` com evidência.
3. **Verificar segredos** no diff antes do push (repo é PÚBLICO): nada de chaves,
   senhas, cookies, IP do servidor.
4. Commit e `git push origin HEAD:main`.
5. Acompanhar a CI: `gh run watch <id> -R pedroleondev/transcreve.ai --exit-status`
   (o `gh` fica em `C:\Program Files\GitHub CLI\gh.exe`).
6. Acompanhar o servidor até aparecer `NO AR` (ou falha):
   `ssh root@<IP> 'tail -n 20 /var/log/falou-deploy.log'`
7. Confirmar: `curl -s https://falou-ai.pegazus.tech/api/health` → `version` = 12
   primeiros caracteres do commit.
8. Responder ao usuário com a versão no ar e o que mudou.

## Comandos no servidor

- `falou-deploy --status` — imagem no ar, último deploy, saúde, fim do log
- `falou-deploy --force` — reimplanta a main atual
- Rollback: `docker service update --image falou-ai:<sha-anterior> falou-ai_falou_app`
  (`docker images falou-ai` lista as 5 últimas). Banco: backups em
  `/root/falou-ai/backups/pre-deploy-*.dump` (`pg_restore`).
- Commit que falhou fica em `/opt/falou-deploy/state/failed_shas`; o próximo commit
  tenta de novo. Para retentar o mesmo commit, apagar a linha e rodar `--force`.
- Logs do app: `docker logs $(docker ps -q -f name=falou-ai_falou_app) --since 1h`

## Teste descartável no servidor

```bash
git archive HEAD | ssh root@<IP> 'mkdir -p /tmp/falou-src && tar -x -C /tmp/falou-src && cd /tmp/falou-src && docker build -q -t falou-ai:test .'
```
Depois subir `postgres:16-alpine` + `falou-ai:test` numa rede própria com
`NODE_ENV=development TRANSCRIBE_PROVIDER=mock ANALYSIS_MOCK=1`, admin de teste
gerado na hora, e rodar `tests/e2e_fixes.js` num `node:20-alpine` na mesma rede.
Remover tudo ao final (`docker rm -f`, `docker network rm`, `rm -rf /tmp/falou-*`).

## Não fazer

- Não clicar "Update the stack" no Portainer: as envs salvas lá estão desatualizadas;
  o agente troca só a imagem e as envs vivem no serviço.
- Não usar GHCR/Watchtower (removidos; Watchtower não funciona com Swarm).
- Não impersonar usuários em produção para testar (nada de gerar JWT com o segredo).

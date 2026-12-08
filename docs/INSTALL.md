# INSTALL.md — Guia de Self-Hosting

> Como baixar, instalar e configurar o Falou.ai na sua própria máquina ou servidor. Duas rotas: **Docker Compose** (recomendado) e **instalação direta com Node.js**.

## ⚠️ Antes de instalar — leia isto

O isolamento multiusuário ainda não está completo. Estado atual das três vulnerabilidades encontradas na auditoria ([MULTIUSER.md](MULTIUSER.md)):

- ✅ **Resolvido (T-01):** requisição sem token agora retorna **401** — não existe mais bypass de autenticação nem senhas mestras.
- ✅ **Resolvido (T-15):** a chave da OpenRouter fica **cifrada em repouso** (AES-256-GCM) no SQLite e só sai do servidor mascarada (`sk-or-v1-…abcd`); o diretório do projeto não é mais publicado como estático.
- ⏳ **Em aberto (T-02):** as queries ainda não filtram por dono — todo usuário autenticado enxerga o conteúdo dos outros.

**Use com segurança assim:**
- ✅ Uso pessoal/único, na sua própria máquina ou numa rede privada (VPN/LAN)
- ✅ Atrás de um proxy com autenticação própria (Traefik + Basic Auth, Cloudflare Access, Tailscale) enquanto T-02 não é resolvida
- ❌ **Não** exponha a porta pública para mais de uma pessoa confiável usar até T-02/T-03 fecharem

## Requisitos

| Rota | Requisito |
|---|---|
| Docker Compose | Docker Engine + Docker Compose v2. Opcional: Traefik já rodando na máquina se quiser domínio próprio |
| Instalação direta | Node.js 20+, `ffmpeg`/`ffprobe` instalados e no `PATH`, SQLite (embutido via `sqlite3` npm) |
| Ambos | Uma chave de API da [OpenRouter](https://openrouter.ai/) com crédito — é o único custo recorrente do sistema |

## 1. Baixar o projeto

```bash
git clone https://github.com/pedroleondev/transcreve.ai.git
cd transcreve.ai
```

Sem acesso ao repositório? Baixe o `.zip` da página do GitHub ("Code" → "Download ZIP") e extraia.

## 2. Conseguir sua chave da OpenRouter

1. Crie uma conta em [openrouter.ai](https://openrouter.ai/)
2. Adicione crédito (o consumo é por segundo de áudio transcrito — ver tabela de preços em [../pipeline.md](../pipeline.md) §7)
3. Em **Keys**, crie uma chave nova — o formato começa com `sk-or-v1-`
4. Guarde essa chave, você vai colar no `.env` no próximo passo

## 3. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite `.env`:

```dotenv
PORT=3000
JWT_SECRET=gere_um_valor_aleatorio_longo_aqui
APP_SECRET_KEY=gere_outro_valor_aleatorio_longo_aqui
OPENROUTER_API_KEY=sk-or-v1-sua-chave-aqui
```

Gere `JWT_SECRET` e `APP_SECRET_KEY` fortes em vez de deixar o default (o default é público, está no código-fonte):

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Rode o comando **duas vezes** — um valor para cada variável. **Nunca** reutilize o valor de exemplo do `docker-compose.yml`.

> **Por que `APP_SECRET_KEY` importa tanto:** ela é a chave-mestra que cifra (AES-256-GCM) os segredos guardados no banco — hoje, a chave da OpenRouter. Sem essa variável, ou com o valor trocado, o sistema **não consegue ler a chave cifrada** (em `NODE_ENV=production` o servidor nem sobe). Guarde-a no mesmo cofre do backup do `.env`. Rotação segura em [MULTIUSER.md](MULTIUSER.md) e no checklist de deploy.

## 4A. Subir com Docker Compose — sem domínio (uso local)

Mais simples: acesso por `http://localhost:3000`, sem Traefik.

```bash
docker compose up -d
```

Isso builda a imagem (instala `ffmpeg` dentro do container) e sobe o serviço lendo `JWT_SECRET`/`OPENROUTER_API_KEY` do `.env`. Verifique:

```bash
docker compose logs -f transcreveai
```

Acesse `http://localhost:3000`.

## 4B. Subir com Docker Compose + Traefik (HTTPS local)

O `docker-compose.yml` já inclui um **Traefik embutido** na mesma rede do app, com HTTPS de verdade via uma **CA local própria** (`certs/`). Serve para desenvolvimento e uso na LAN sem o aviso de "conexão não segura" no celular/navegador.

Como funciona:
- Traefik escuta em `:80` (redireciona tudo para HTTPS), `:443` (HTTPS com certificado local) e `:8080` (dashboard, sem auth — LAN de dev apenas)
- O roteamento é **estático, por arquivo** (`traefik/dynamic.yml`) — nenhum `docker.sock` exposto
- O certificado cobre `transcreveai.local`, `transcreveai.localhost`, `localhost`, `192.168.1.3` e `127.0.0.1` e é assinado pela CA em `certs/rootCA.pem`

Passos:

1. **Confie na CA local em cada dispositivo que for acessar** (senão o navegador avisa):
   - **Windows (Chrome/Edge):** dê duplo clique em `certs/rootCA.pem` → *Instalar Certificado* → **Máquina Local** → colocar em *Autoridades de Certificação Raiz Confiáveis* → concluir (aceite o prompt de admin). Pelo store só do usuário o Chromium **não** confia.
   - **Android (ex. acessar do celular na mesma Wi-Fi):** envie `certs/rootCA.pem` para o aparelho → *Configurações → Segurança → Mais configurações de segurança → Instalar certificado → Certificado da CA* → selecione o arquivo.
2. Suba os dois serviços:
   ```bash
   docker compose up -d
   ```
3. Acesse `https://192.168.1.3` (ou `https://transcreveai.local` se apontar esse nome no `hosts` da máquina cliente para o IP do servidor). O acesso direto em `http://192.168.1.3:3000` continua existindo para depuração.

Renovando os certificados (a CA dura 10 anos, o leaf 5):

```bash
openssl req -x509 -new -nodes -key certs/rootCA-key.pem -sha256 -days 3650 \
  -out certs/rootCA.pem -subj "/CN=Falou.ai Local CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
openssl req -new -key certs/transcreveai-key.pem -out /tmp/leaf.csr -subj "/CN=transcreveai.local"
openssl x509 -req -in /tmp/leaf.csr -CA certs/rootCA.pem -CAkey certs/rootCA-key.pem \
  -CAcreateserial -out certs/transcreveai-cert.pem -days 1825 -sha256 \
  -extfile <(echo "subjectAltName=DNS:transcreveai.local,DNS:transcreveai.localhost,DNS:localhost,IP:192.168.1.3,IP:127.0.0.1
basicConstraints=CA:FALSE
keyUsage=digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth")
docker compose restart traefik
```

> **Atenção:** `certs/rootCA-key.pem` é a chave privada da sua CA — quem a tiver pode assinar certificados que o seu navegador confia. Está no `.gitignore` de propósito; nunca committe a pasta `certs/`.

### Portainer + Swarm na KVM2 — produção

Domínio: **https://falou-ai.pegazus.tech**. Use exclusivamente
[deploy/portainer-stack.yml](../deploy/portainer-stack.yml) na stack **falou-ai**.
O compose da raiz é para desenvolvimento no notebook (bind-mount e Traefik local).
O arquivo local portainer-stack-new.yml não é uma stack válida.

**Diagnóstico em 20/10/2026:** SSH confirmou Swarm ativo, PegazusNet overlay e
Traefik v3.5.3. A imagem privada já estava disponível. Banco e app estavam 0/1:
POSTGRES_PASSWORD vazio impedia inicializar o PostgreSQL; o app falhava com
ENOTFOUND falou_db. ADMIN_EMAIL e ADMIN_PASSWORD também estavam vazios.
Não era falta de memória: havia aproximadamente 5,5 GiB disponíveis naquele momento.

**Primeira configuração:**

1. DNS A de falou-ai.pegazus.tech deve apontar para a KVM. Se houver AAAA,
   ele também deve alcançar este servidor. Traefik já usa websecure e letsencryptresolver.
2. No manager, criar volumes externos (não apagar/recriar volumes existentes):
   docker volume create falou_uploads e docker volume create falou_pgdata.
3. Portainer → Registries: manter ghcr.io com usuário pedroleondev e PAT
   read:packages. O GITHUB_TOKEN do Actions publica imagens; não substitui a
   credencial permanente do Portainer para baixá-las.
4. Na stack falou-ai, preencher as variáveis abaixo e substituir o editor
   pelo arquivo versionado. Remover o serviço Watchtower apenas desta stack.
   Watchtower não é o mecanismo de atualização dos serviços Swarm.
5. Deploy e verificar falou_app e falou_db em 1/1, depois /api/health e /app.

| Variável da stack | Configuração |
|---|---|
| FALOU_DOMAIN | falou-ai.pegazus.tech (padrão) |
| JWT_SECRET | Aleatório longo, obrigatório |
| APP_SECRET_KEY | Aleatório com pelo menos 32 caracteres; preservar junto ao backup |
| ADMIN_EMAIL / ADMIN_PASSWORD | Obrigatórios; senha com pelo menos 8 caracteres, usados no primeiro seed |
| FALOU_DB_PASSWORD | Obrigatória; mesma senha no banco e app, via campos PG separados |
| OPENROUTER_API_KEY | Seed opcional; pode cadastrar a chave depois no painel admin |
| WORKER_CONCURRENCY / CHUNK_CONCURRENCY | Padrões 1 / 2 para compartilhar a KVM com os outros apps |
| BILLING_STRICT | false para uso pessoal sem cobrança; true exige ASAAS_WEBHOOK_TOKEN |
| ASAAS_API_KEY / ASAAS_WEBHOOK_TOKEN | Preencher ao ativar cobrança |
| SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS / SMTP_SECURE / MAIL_FROM | Configurar para cadastro público; sem SMTP ele permanece fechado |
| FALOU_IMAGE | Actions preenche o digest; primeiro deploy usa latest |

As variáveis obrigatórias vazias agora impedem o deploy na validação do YAML.
A senha do Postgres só inicializa um volume novo: alterá-la na stack não troca
uma senha já gravada no banco. O banco usa rede privada backend, sem porta publicada.
APP_SECRET_KEY nunca deve ser regenerada ao atualizar uma instalação existente.

**Atualização automática após push na main:**

O workflow publica no GHCR e só depois atualiza o Portainer pela API. Não depende
de notebook ligado, Watchtower ou webhook Business. A stack precisa ser criada
pelo editor/upload, sem uma segunda automação GitOps concorrente.

No GitHub → Settings → Environments → production, cadastrar:

| Tipo | Nome | Valor |
|---|---|---|
| Variable | PORTAINER_URL | https://portainer.pegazus.tech |
| Variable | PORTAINER_STACK_ID | ID numérico da stack falou-ai na URL do Portainer |
| Secret | PORTAINER_API_KEY | Token de acesso criado em My account → Access tokens no Portainer, com acesso à stack/ambiente |

Em Settings → Secrets and variables → Actions → **Variables do repositório**,
criar PORTAINER_DEPLOY_ENABLED=true apenas depois de corrigir o primeiro deploy.
A chave da API fica em Secret, nunca em arquivo versionado ou log. Não enviar a
chave SSH pessoal ao GitHub; este fluxo usa a API HTTPS do Portainer.

O script scripts/deploy-portainer.js lê e preserva as envs atuais, atualiza o
conteúdo da stack a partir do repositório e fixa FALOU_IMAGE no digest do build.
Prune remove serviços retirados **somente desta stack** (o Watchtower antigo).
O job espera o digest correto no serviço/tarefa, a conclusão do rolling update e
HTTPS /api/health saudável. Rollback ou timeout fazem o Actions falhar.
Build de tag publica imagem, mas só main implanta automaticamente.

**Rotina local → produção:** desenvolver/testar no compose local, commitar em
branch, integrar na main e enviar ao GitHub. Não versionar .env, banco ou uploads.
O compose local continua independente. Uma publicação de código não transfere
as transcrições locais; migrar o histórico exige backup/restauração do banco e
uploads, preservando APP_SECRET_KEY. Não copiar SQLite por cima do Postgres.

**Rollback:** no editor de envs do Portainer, definir FALOU_IMAGE para o digest
anterior e atualizar a stack. O Swarm também faz rollback de imagem se a atualização
falhar. Isso não desfaz migrações de banco; fazer backup antes de mudanças de schema.
Uma réplica e stop-first implicam uma breve interrupção durante atualizações;
publicar quando a fila estiver ociosa evita interromper transcrições.

**Backup no host** (guardar também fora da KVM e proteger os segredos):

```bash
docker exec $(docker ps -q -f name=falou-ai_falou_db) pg_dump -U falou -Fc falou > backup_falou.dump
docker run --rm -v falou_uploads:/data:ro -v "$PWD":/backup alpine tar czf /backup/falou_uploads.tar.gz -C /data .
```

Em um Swarm com vários managers, fixar os serviços no nó dos volumes antes de
expandir o cluster; volumes locais não migram automaticamente entre nós.

## 4C. Instalação direta com Node.js (sem Docker)

```bash
npm install
```

Instale `ffmpeg` e `ffprobe` e garanta que estão no `PATH`:

- **Windows:** baixe um build estático (ex. gyan.dev), extraia e adicione a pasta `bin` ao `PATH`
- **macOS:** `brew install ffmpeg`
- **Linux (Debian/Ubuntu):** `sudo apt install ffmpeg`

Confirme:

```bash
ffmpeg -version
ffprobe -version
```

Suba o servidor:

```bash
npm start
```

Acesse `http://localhost:3000`. Para desenvolvimento com reload automático: `npm run dev`.

## 5. Primeiro acesso

O sistema cria um admin padrão automaticamente no primeiro boot:

```
E-mail: admin@turboscribe.local
Senha:  admin123
```

**Troque essa senha imediatamente** — a UI de troca de senha *pelo próprio usuário* ainda não existe (ver [TASKS.md](TASKS.md) T-09); enquanto isso, um admin pode redefinir a senha de qualquer conta em **Painel SaaS Admin → Usuários → Resetar senha** (T-23), e a criação de novos usuários/admins também é feita nessa aba. Até lá, trate esse admin default como uma credencial temporária de instalação, não como a conta real de uso.

A chave da OpenRouter que você colocou no `.env` é importada **uma única vez** no primeiro boot: o sistema cifra (AES-256-GCM, com `APP_SECRET_KEY`) e grava no SQLite. A partir daí o banco é a fonte de verdade e o `.env` pode ficar sem `OPENROUTER_API_KEY`.

Para conferir, trocar ou cadastrar uma chave, use a **sidebar → CONFIGURAR CHAVE** (ou **Admin → Chaves de API**):

1. Cole a chave (campo protegido, com botão de mostrar/ocultar)
2. Clique em **Testar chave** — o sistema valida contra a OpenRouter (`GET /api/v1/auth/key`, sem gastar crédito) e mostra limite/disponível
3. Digite a **senha do administrador** e salve — só é possível salvar após um teste OK

A chave nunca é devolvida pela API: a interface mostra apenas a versão mascarada (`sk-or-v1-…abcd`). Troca exige a senha do admin autenticado; 5 senhas erradas em 10 minutos bloqueiam o IP temporariamente.

## 6. Testar a instalação

Com o servidor rodando:

```bash
node test_suite.js
```

Usa o arquivo de áudio versionado em `tests/fixtures/sample.ogg` (voz sintética, sem dado real — ver [workflow.md](workflow.md#teste-com-arquivo-base)). Consome um pouco de crédito real da OpenRouter (é a mesma chave que você configurou). Uma suíte 100% verde confirma: upload, pipeline de transcrição, exportação, chat e tradução funcionando ponta a ponta.

## 7. Backup — não perca o seu trabalho

Três coisas guardam todo o estado do sistema, e nenhuma delas é o código-fonte:

| O quê | Onde | Como fazer backup |
|---|---|---|
| Banco de dados (usuários, transcrições, textos, configurações) | `turboscribe.sqlite` | Copiar o arquivo (com o serviço parado, ou aceitar pequena janela de inconsistência com ele rodando) |
| Áudios originais enviados | `uploads/` | Copiar a pasta |
| Segredos (JWT, OpenRouter) + chave-mestra de cifra | `.env` (`JWT_SECRET`, `OPENROUTER_API_KEY`, `APP_SECRET_KEY`) | Guardar em um cofre de senhas — **nunca** commitar. Sem `APP_SECRET_KEY`, a chave OpenRouter cifrada no banco é **irrecuperável** |

```bash
# Exemplo simples de backup
docker compose stop transcreveai
tar -czf backup-$(date +%F).tar.gz turboscribe.sqlite uploads/ .env
docker compose start transcreveai
```

O **código** do projeto é o que menos risco de perda tem — se este repositório tem um remote no GitHub (`git remote -v`), um `git push` regular já é backup suficiente para o código. O que precisa de rotina de backup separada é o trio acima, porque fica fora do Git de propósito (`.gitignore`).

## 8. Atualizando

**Docker Compose:**
```bash
git pull
docker compose build   # só necessário se Dockerfile ou dependências de sistema mudaram
docker compose up -d
```

**Instalação direta:**
```bash
git pull
npm install
npm start
```

Regra prática: mudou só `.js`/`.html` → `docker compose restart transcreveai` basta. Mudou o `Dockerfile` ou dependência de sistema → precisa `build`. Detalhe em [../pipeline.md](../pipeline.md) §1.4.

## 9. Cobrança recorrente via Asaas (opcional — T-27)

O sistema monetiza sozinho: o usuário escolhe Bronze, Prata ou Ouro no botão
**Fazer upgrade**, paga a fatura (PIX, boleto ou cartão) e o plano é liberado
**automaticamente** pelo webhook. Atraso suspende a conta (dados intactos);
cancelamento volta ao plano gratuito.

**Sem configurar nada**, a plataforma roda normal com os botões de assinatura
em "Em breve". Para ligar a cobrança:

1. Crie a conta no [Asaas](https://www.asaas.com) e gere a chave de API
   (Integrações → API). Para testar sem dinheiro real, use o
   [ambiente sandbox](https://sandbox.asaas.com) — a API é a mesma, só a URL muda.
2. No `.env`:

```dotenv
ASAAS_API_KEY=$aact_sua_chave_aqui
ASAAS_API_URL=https://sandbox.asaas.com/api/v3   # produção: https://www.asaas.com/api/v3
ASAAS_WEBHOOK_TOKEN=gere_um_valor_aleatorio
```

3. No painel do Asaas (Webhooks), aponte para
   `https://seu-dominio/api/webhooks/asaas` usando o **mesmo** token do passo 2.
4. `docker compose up -d transcreveai` (as novas variáveis exigem recreate).

**Importante:** em `NODE_ENV=production` o servidor **recusa subir** sem
`ASAAS_WEBHOOK_TOKEN` (o webhook é a alma da cobrança). Para desenvolver
localmente sem cobrança, defina `BILLING_STRICT=false` no `.env`.

Preços e cotas (R$ / transcrições por dia) ficam em `system_settings` — o
admin ajusta no painel (Configurações) sem tocar em código. Defaults:
bronze R$ 19,90/mês (15/dia), prata R$ 49,90 (60/dia), ouro R$ 99,90
(ilimitado); anual com ~2 meses de desconto.

## 10. Solução de problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `ffmpeg: not found` nos logs, todas as transcrições falham | Mexeu no `Dockerfile` mas só rodou `restart` | `docker compose build && docker compose up -d` |
| Porta 3000 já em uso | Outro serviço na mesma porta | Mude `PORT` no `.env` e o mapeamento `ports:` no `docker-compose.yml` |
| Login com `admin123` não funciona mais | Você já trocou a senha (correto!) | Use a nova senha, ou restaure o backup do `turboscribe.sqlite` se perdeu a credencial |
| `SQLITE_BUSY` sob uso simultâneo | Banco sem WAL, limitação conhecida | Ver [MULTIUSER.md](MULTIUSER.md) R-02 e [TASKS.md](TASKS.md) T-08 |
| Servidor recusa subir com `APP_SECRET_KEY` (produção) | Variável ausente ou com < 32 chars | Gere um valor aleatório (seção 3). **Atenção:** se o banco já tem chave cifrada com outro segredo, recadastre a chave OpenRouter pela sidebar após subir |
| Transcrições falham com "Nao foi possivel decifrar o segredo" | `APP_SECRET_KEY` do `.env` foi trocada sem recifrar o banco | Restaure o valor anterior (backup) ou recadastre a chave OpenRouter em **sidebar → CONFIGURAR CHAVE** |
| Traefik não roteia para o serviço | Rede diferente entre Traefik e o container | Confirme que ambos estão na mesma rede Docker (`docker network inspect`) |

## Ver também
- [../README.md](../README.md) — visão geral do projeto
- [product.md](product.md) · [stack.md](stack.md) · [system_design.md](system_design.md)
- [MULTIUSER.md](MULTIUSER.md) — antes de convidar mais de uma pessoa para usar
- [../pipeline.md](../pipeline.md) — Git Flow e detalhe do pipeline de transcrição

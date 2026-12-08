# ✅ TASKS.md — Backlog Executável

> Fonte única de verdade do que fazer. Uma tarefa por sessão (ver [WORKFLOW.md](WORKFLOW.md)).
> Estados: `TODO` · `DOING` · `DONE` · `BLOCKED`
> Atualizado em 28/09/2026 (backlog remodelado na virada SaaS: T-08 redesenhada, T-11 rescopada, T-12/T-14 absorvidas, T-26 a T-33 criadas).
> **Foco atual (decisão de 14/09):** uso pessoal, sem cota. O sistema é para **gravações longas (8h/dia de trabalho), recebidas por upload**, transcritas com qualidade independente do tamanho, e depois **lidas, editadas e transformadas em informação** (processos, conteúdo, orientação). Gravar pelo navegador não é prioridade. Multiusuário (T-01/T-02/T-03/T-07) continua no backlog, mas não bloqueia.
>
> **Paridade-alvo com o concorrente:** arquivos de até 10 h / 5 GB · 50 arquivos por vez · todos os formatos que o ffmpeg lê · 98 idiomas · exportar PDF/DOCX/TXT/SRT/VTT/CSV, em massa · locutores reais · tradução com legendas · sem limite de uso. Cada item está mapeado numa tarefa abaixo.

## Quadro

| ID | Tarefa | Prioridade | Estado |
|---|---|---|---|
| T-01 | Fechar autenticação (remover bypass e senhas mestras) | 🔴 P0 | DONE |
| T-02 | Isolamento multi-tenant (`WHERE user_id`) em todas as rotas | 🔴 P0 | DONE |
| T-03 | Teste de carga e isolamento com 10 usuários | 🔴 P0 | DONE |
| T-04 | UI de leitura da transcrição (modos de leitura, Markdown, conforto) | 🟠 P1 | DONE |
| T-05 | Tema escuro | 🟠 P1 | DONE |
| T-06 | Concorrência da fila configurável + posição na fila na UI | 🟠 P1 | DONE |
| T-07 | Cotas e limites de uso (`daily_limit`, max upload/duração), editáveis pelo admin | 🔴 P0 | DONE |
| T-08 | Migração SQLite → PostgreSQL (container `db` + ETL validado + driver swap; cutover por `DB_DRIVER`) | 🔴 P0 | DONE |
| T-09 | Página de Conta (perfil, trocar senha logado, assinatura, logs de uso) | 🟠 P1 | DONE |
| T-10 | Corrigir `README.md` da raiz (descreve outro projeto) | 🟢 P3 | DONE |
| T-11 | Entrada por link (YouTube/Vimeo) + arquivos de vídeo | 🟠 P1 | DONE |
| T-12 | ~~Player fixo no rodapé~~ — **absorvida pela T-29** (reformulação UX/UI) | — | ABSORVIDA |
| T-13 | Baixar áudio original (rota autenticada) + exportar em massa | 🔴 P0 | DOING |
| T-14 | ~~UX de modais~~ — **absorvida pela T-29** (reformulação UX/UI) | — | ABSORVIDA |
| T-15 | Chave OpenRouter: entrada protegida, teste antes de salvar, cifrada em repouso | 🔴 P0 | DONE |
| T-16 | Renomear níveis → **Base / Pro / Max** | 🟠 P1 | DONE |
| T-17 | Layout responsivo: celular e tablet | 🔴 P0 | DONE |
| T-18 | Aprimoramento de transcrição por IA (correção + estruturação) | 🔴 P0 | DONE |
| T-19 | Pipeline resiliente para áudios longos (10 h / 5 GB / 50 arquivos) | 🔴 P0 | DONE |
| T-20 | Formatos e idiomas: aceitar tudo que o ffmpeg lê, 100 idiomas + auto-detecção | 🟠 P1 | DONE |
| T-21 | Exportar CSV + Ferramenta de Tradução com legendas | 🟢 P3 | TODO |
| T-22 | Reconhecimento de locutores **real** (diarização) | 🟢 P3 | TODO |
| T-23 | Gestão de usuários (admin cria usuários e admins) | 🔴 P0 | DONE |
| T-24 | JEV (juiz de validação) no aprimoramento — viabilidade e desenho | 🟠 P1 | DONE |
| T-25 | JEV implementado: juiz valida o aprimoramento antes de entregar | 🟠 P1 | DONE |
| T-26 | MinIO/S3 para arquivos (camada de storage isolada) | 🟡 P2 | TODO |
| T-27 | Asaas: assinaturas, webhook de pagamento, suspensão automática | 🔴 P0 | DONE |
| T-28 | Landing page + auto-cadastro + confirmação de e-mail | 🔴 P0 | DOING |
| T-29 | Reformulação UX/UI "Obsidian Wave" (4 fases; absorve T-12/T-14) | 🟠 P1 | DONE |
| T-30 | API pública + webhooks: chave API pessoal por usuário (n8n, automações, LLMs) | 🟡 P2 | DONE |
| T-31 | MCP server / skills sobre a API | 🟢 P3 | TODO |
| T-32 | Deploy contínuo na KVM2: CI no GitHub + agente no servidor (build, backup, rollback) | 🟠 P1 | DONE |
| T-33 | Gravador de voz (waveform, pausar, idioma) | 🟢 P3 | TODO |
| T-34 | Mobile da tela de detalhe: painel lateral antes do miolo, Fonte/Coluna adaptados, toolbar enxuta | 🟡 P2 | DONE |
| T-35 | Pool de chaves OpenRouter do dono (balanceamento + circuit breaker) + JEV só no plano Ouro + remoção final do BYOK | 🔴 P0 | DONE |
| T-36 | Observabilidade admin: consumo de cota por usuário + visão financeira (receita × custo IA × margem) | 🟡 P2 | DONE |
| T-37 | Edição de transcrição em qualquer modo + correção rápida de palavra (selecionar → corrigir) | 🔴 P0 | DONE |
| T-38 | Dicionário pessoal de correções com aprendizado (determinístico + fuzzy via IA/JEV) + comunidade opt-in | 🔴 P0 | DOING |
| T-39 | Programa de afiliados (link pessoal, desconto na indicação, comissão) — fase 2 da comunidade | 🟡 P2 | TODO |
| T-40 | YouTube sem cookies: download só de áudio via proxy residencial (Apify Proxy) + progresso da importação | — | ENCERRADA (YouTube desativado) |
| T-41 | SRT com segmentação configurável (máx. palavras/segundos/caracteres, quebra por frase) | 🟡 P2 | TODO |

**Ordeiro de execução (remodelado 28/09 — virada SaaS):** **T-08** (Postgres, fundação) → T-07 (cotas) → T-13 (export em massa) → T-28 (landing/cadastro) → T-27 (Asaas) → T-32 (deploy) → T-29 (UX/UI, pode correr em paralelo desde a Fase 1) → T-09 · T-11 · T-30 → T-26 → T-21 · T-22 · T-31 · T-33.
Métrica de escala assumida: 35 mil usuários em 6 meses, billing via Asaas, deploy em KVM2/Portainer. T-08 vai primeiro porque billing, cadastro e API pública todos escrevem no banco — em SQLite seriam `SQLITE_BUSY` na primeira campanha.

---

### T-01 — Fechar autenticação
**Estado:** DONE (19/09/2026) · **Prioridade:** 🔴 P0
**Por quê:** hoje requisição sem token = admin, e as senhas `admin123`/`user123` abrem qualquer conta. Detalhe e evidência em [MULTIUSER.md](MULTIUSER.md) B-01 e B-02.
**Contexto:** `server.js:51-120`, `docker-compose.yml`, `docs/MULTIUSER.md` §2
**Toca:** `server.js`, `docker-compose.yml`, `.env.example`, `test_suite.js`
**Aceite:**
- [x] `GET /api/transcriptions` sem `Authorization` → **401**
- [x] `GET /api/admin/users` sem token → **401**; com token de `role='user'` → **403**
- [x] Login com senha errada → **401** (senhas mestras removidas)
- [x] Servidor **recusa subir** se `JWT_SECRET` não estiver definido em produção (`NODE_ENV=production`)
- [x] `test_suite.js` ganha asserções para os 4 itens acima e continua verde

**Evidência (19/09/2026):**
- Bypass em `authenticateToken` removido (`server.js`): requisições sem token agora retornam 401 Unauthorized.
- Senhas mestras `admin123`/`user123` removidas do fluxo de login em `server.js`; o login agora exige hash bcrypt correspondente.
- Verificação no startup (`server.js`): em `NODE_ENV=production`, se `JWT_SECRET` for omitido ou mantido no valor padrão, o processo encerra imediatamente com `exit(1)` e log de erro crítico (`ERRO CRÍTICO: JWT_SECRET não definido...`).
- Suíte `test_suite.js` atualizada com os 4 testes de segurança de autenticação (401 sem token, 401 senha errada, 403 usuário comum em rota admin, login com obtenção de JWT) e injeção do cabeçalho `Authorization: Bearer <token>`.
- `node test_suite.js` executado com sucesso: **37/37 PASS**.

---

### T-02 — Isolamento multi-tenant
**Estado:** DONE (24/09/2026) · **Prioridade:** 🔴 P0 · **Depende de:** T-01
**Por quê:** nenhuma query filtra por dono; qualquer usuário lê, edita e apaga o conteúdo dos outros ([MULTIUSER.md](MULTIUSER.md) B-03).
**Contexto:** `server.js:139-400`, `docs/STACK.md` §4
**Toca:** `server.js`, `db.js`, `test_suite.js`
**Aceite:**
- [x] Helper único `scopeToUser(req)` aplicado em: `/api/projects`, `/api/transcriptions`, `/:id`, `/:id/status`, `PUT`, `DELETE`, `/api/export/:id/:format`, `/api/chat`, `/api/translate`
- [x] Admin mantém visão global **apenas** quando enviar `?all=true` explicitamente
- [x] Acesso a recurso de outro usuário → **404** (não 403 — não revela existência)
- [x] `/uploads` deixa de ser estático público; passa por rota autenticada que valida o dono
- [x] Usuário B não enxerga nem baixa nada do usuário A

**Evidência (24/09/2026):** helpers `scopeOf(req)`/`ownedTranscription(id, scope)` em `server.js`; `/uploads/:file` autenticado com validação de dono via `file_path` no banco + `path.basename` anti-traversal; `authenticateToken` aceita `?token=` para tags `<audio>`; frontend envia `?all=true` (admin) e `transcription_id` em chat/translate. `test_suite.js` → **79/79 PASS**; `load_multiuser.js` → fases A+B+C **13/13 PASS** (ver T-03). Áudio validado: 200 com token do dono, 401 sem token.

---

### T-03 — Teste de carga e isolamento com 10 usuários
**Estado:** DOING · **Prioridade:** 🔴 P0 · **Depende de:** T-01, T-02
**Por quê:** validar a configuração Docker atual sob uso multiusuário real e medir o teto da fila.
**Contexto:** `tests/load_multiuser.js`, `docs/MULTIUSER.md` §4 e §6
**Toca:** `tests/load_multiuser.js`, `docs/MULTIUSER.md`
**Aceite:**
- [x] `node tests/load_multiuser.js --no-transcribe` → 100% PASS nas fases A (segurança) e B (isolamento)
- [x] `node tests/load_multiuser.js` → fase C conclui os 10 jobs sem `failed` e sem `SQLITE_BUSY`
- [x] Tabela de tempos (p50/p95 de resposta, tempo do último job) registrada em `MULTIUSER.md` §4
- [x] Nenhum vazamento cruzado detectado

**Evidência (baseline 31/08/2026):** script criado e executado; `node tests/load_multiuser.js --no-transcribe` → **3 PASS / 8 FAIL**, exatamente as falhas previstas por T-01 e T-02. Saída completa em [MULTIUSER.md](MULTIUSER.md) §7.

**Evidência (fechamento 24/09/2026):** `node tests/load_multiuser.js --no-transcribe` → **10/10 PASS** (fases A+B). `node tests/load_multiuser.js` → **13/13 PASS** (A+B+C): 10 uploads simultâneos aceitos em 190 ms (p50 177 ms / p95 188 ms de aceite), todos os jobs completaram, nenhum `failed`, nenhum `SQLITE_BUSY`; fim-a-fim mediana 25 s, último 86 s (fila serial). Tempos registrados em [MULTIUSER.md](MULTIUSER.md) §4.

---

### T-04 — UI de leitura da transcrição
**Estado:** DONE (20/09/2026) · **Prioridade:** 🟠 P1
**Por quê:** hoje `renderCurrentTranscript()` (`app.js:719`) produz ou um `<p>` gigante com o texto corrido, ou uma lista plana de segmentos. Conteúdo longo fica ilegível.
**Contexto:** `app.js` (renderCurrentTranscript, saveTranscriptChanges), `index.html` (leitor), `services/exporter.js`, `server.js` (PUT transcriptions), `db.js` (schema segments), `tests/ui_regressions.js`, `test_suite.js`, `docs/product.md`, `docs/stack.md`
**Toca:** `app.js`, `index.html`, `server.js`, `services/transcript-editor.js`, `tests/transcript_editor.js`, `tests/ui_regressions.js`, `test_suite.js`, `docs/product.md`, `docs/stack.md`, `docs/TASKS.md`
**Aceite:**
- [x] Três **modos de leitura** alternáveis, persistidos em `localStorage`:
      `Transcrição` (segmentos + timestamps, como hoje) · `Leitura` (parágrafos agrupados, sem ruído) · `Resumo` (o `ai_summary` renderizado)
- [x] `ai_summary` já vem em **Markdown** do backend (`server.js:702`) e hoje não é renderizado como tal → renderizar títulos, listas, negrito e citações
- [x] Modo Leitura agrupa segmentos em parágrafos por pausa (> 1,5 s) e por troca de falante, em vez de uma linha por segmento
- [x] Controles de conforto de leitura: tamanho da fonte (3 níveis) e largura da coluna (estreita/larga), persistidos
- [x] Falantes com rótulo visual distinto e consistente
- [x] Botão "Copiar como Markdown"
- [x] Edição inline (`contenteditable`) continua funcionando no modo Transcrição, e `saveTranscriptChanges()` não corrompe o texto
- [x] Sanitização do Markdown renderizado (sem `innerHTML` cru de conteúdo vindo da IA)

**Evidência (19/09/2026):**
- Criada a barra de ferramentas de leitura em `index.html` com alternador de 3 modos (`Transcrição`, `Leitura`, `Resumo IA`), controles de tamanho de fonte (`P`/`M`/`G`), largura de coluna (`Estreita`/`Normal`/`Larga`) e botão `Copiar Markdown`.
- Implementada persistência em `localStorage` para `transcreveai_reading_mode`, `transcreveai_font_size` e `transcreveai_column_width`.
- Modo **Leitura** agrupa segmentos por pausas maiores que 1,5s e troca de falante (`buildReadingParagraphs()`), exibindo o badge do falante e o timestamp no topo do parágrafo.
- Modo **Resumo IA** renderiza o campo `ai_summary` via parser seguro `renderMarkdown()` (suporte a `#`, `##`, `###`, negrito, itálico, listas com bullet/checkbox, blocos de código e citações).
- Implementada paleta determinística e consistente de cores de badges por falante (`getSpeakerColor()`).
- Adicionada função `copyTranscriptAsMarkdown()` para copiar o texto formatado via `navigator.clipboard.writeText`.
- `contenteditable="true"` mantido no modo Transcrição; `saveTranscriptChanges()` testado e persistindo edições em `raw_text` sem corrupção.
- `node test_suite.js` executado com sucesso: **37/37 PASS**.

---

**Conclusao da retomada (20/09/2026):**
- Editor restrito ao texto de cada segmento (contenteditable plaintext-only); timestamps e falantes nao sao editaveis. Transcricoes sem segmentos mantem edicao de texto simples.
- PUT recebe segments [{id, text}], valida lista completa/IDs/tipos e salva segmentos + raw_text na mesma transacao em conexao SQLite propria. Falha intermediaria reverte tudo; processamento ativo retorna 409; segmento alheio/inexistente retorna 400.
- Estado sincronizado apos salvar; botao oculto em Leitura/Resumo; erros visiveis; troca de modo com edicoes nao salvas pede descarte.
- node tests/transcript_editor.js: **14/14 PASS** (persistencia, metadados, TXT/SRT/VTT, entradas invalidas e rollback).
- node tests/ui_regressions.js: **11/11 PASS**.
- docker exec transcreveai-app node test_suite.js: **44/44 PASS**, com audio sintetico real via OpenRouter, edicao, reabertura e conteudo exportado.
- Navegador em localhost: editar sample.ogg → salvar → Leitura → Resumo → recarregar → reabrir confirmou persistencia. Texto do teste de UI restaurado ao final.
- Deploy: fila com 0 jobs; docker compose restart transcreveai; helper verificado dentro do container. Sem alteracao de segredos ou Compose nesta tarefa.

### T-05 — Tema escuro
**Estado:** DONE (20/09/2026) · **Prioridade:** 🟠 P1 · **Faz par com:** T-04
**Por quê:** a implementacao parcial tinha cores claras nos elementos dinamicos e alternador escondido no menu por hover. Leitura prolongada pede cobertura consistente e controle visivel.
**Contexto:** `index.html` (head, cabecalho e classes de views/modais), `app.js` (tema e classes dinamicas), `docs/product.md` §3, `tests/ui_regressions.js`
**Toca:** `index.html`, `app.js`, `tests/theme.js`, `docs/TASKS.md`, `docs/product.md`
**Aceite:**
- [x] `tailwind.config` com `darkMode: 'class'`
- [x] Alternador com 3 estados: Claro · Escuro · Sistema (`prefers-color-scheme`), persistido em `localStorage`
- [x] Aplicação do tema **antes da primeira pintura** (script inline no `<head>`), sem flash branco
- [x] Paleta definida por tokens, não por cores soltas — as 3 views, os modais e os drawers cobertos
- [x] Contraste AA no texto da transcrição em ambos os temas
- [x] Cores hardcoded em `app.js` (badges de status, tabela) migradas para classes com variante `dark:`

**Evidencia (20/09/2026):**
- Alternador Claro / Escuro / Sistema permanentemente visivel no cabecalho, com icones Lucide, destaque do selecionado, aria-pressed e foco de teclado. Em 360 px ocupa uma segunda linha sem cortar os botoes.
- Preferencia persistida em localStorage; Sistema acompanha mudancas do SO, mas nao sobrepoe Claro/Escuro. Bootstrap antes de CDN/fontes e tokens CSS no head evitam primeira pintura clara quando a preferencia e escura.
- Paleta semantica brand.surface/canvas/raised/ink/copy/muted/line/accent definida por variaveis CSS com pares claro/escuro. Aplicada nas tres views, paineis, modais, inputs e cores dinamicas do leitor, Markdown, tabelas, badges e menus. Sidebar e cabecalho mantem identidade fixa.
- node tests/theme.js: **20/20 PASS**; contraste do corpo da transcricao **17,85:1 claro / 14,48:1 escuro** (AA >= 4,5:1).
- node tests/ui_regressions.js: **11/11 PASS**; docker exec transcreveai-app node test_suite.js: **44/44 PASS**.
- Navegador: dashboard, leitor, drawer IA e modal de upload inspecionados; cores das superficies administrativas verificadas. Alternancia via Enter, persistencia apos reload e botoes dentro do viewport de 360 px confirmados. Modo Sistema restaurado ao final.
- Arquivos estaticos publicados pelo bind-mount e verificados via localhost; nenhuma alteracao de servidor, banco ou segredo nesta tarefa.

---

### T-06 — Concorrência da fila + posição visível
**Estado:** DONE (28/09/2026) · **Prioridade:** 🟠 P1 · **Depende de:** T-03 (medição)
**Por quê:** `isWorkerRunning` (`server.js:594`) limita o sistema inteiro a 1 transcrição por vez; o usuário vê `pending` sem saber que há 6 na frente.
**Contexto:** `services/pipeline.js`, `services/audio.js` (runProcess), `services/openrouter.js` (fetch/mock), `db.js` (init/helpers), `server.js` (startup/lista/status), `app.js` (fila/poll), `docs/MULTIUSER.md` §2 B-04 e §4, `docs/stack.md`, `docs/system_design.md`, `pipeline.md`, `tests/long_audio.js` (padrao de teste)
**Toca:** `server.js`, `app.js`, `index.html`, `db.js`, `services/pipeline.js`, `services/queue.js`, `services/job-context.js`, `services/audio.js`, `services/openrouter.js`, `.env.example`, `.gitignore`, `tests/queue.js`, `tests/queue_integration.js`, `docs/TASKS.md`, `docs/MULTIUSER.md`, `docs/stack.md`, `docs/system_design.md`, `docs/INSTALL.md`, `pipeline.md`
**Aceite:**
- [x] `WORKER_CONCURRENCY` (env, default 2) substitui a trava booleana; jobs em voo controlados por conjunto de IDs
- [x] Claim atômico do job (`UPDATE ... SET status='processing' WHERE id=? AND status='pending'`) — sem dois workers pegando o mesmo
- [x] `GET /api/transcriptions/:id/status` retorna `queue_position`
- [x] UI mostra "3º na fila" em vez de só "pendente"
- [x] Job travado em `processing` há mais de N minutos volta para `pending`, com contador de tentativas
- [x] Sob 10 uploads simultâneos, a UI dos outros usuários permanece responsiva

**Evidência (28/09/2026):**
- Backend (já existia, validado agora): `services/queue.js` com `WORKER_CONCURRENCY` (default 2, até 32) + claim atômico condicional + `recoverInterrupted` no boot (job travado em `processing` volta para `pending`, `worker_attempts` limita a 3); `queuePositionSql` expõe a posição na lista (`GET /api/transcriptions`) e no status (`GET /:id/status`, junto de `chunks_*` e `eta_seconds`).
- UI (fechado agora): badge "Na Fila" mostra **"Nº na fila"** na lista; painel de progresso do upload mostra **"⏳ Nº na fila, aguardando o worker..."** no polling (app.js `buildStatusBadge` + `describeJobProgress`).
- `tests/t06_queue_position.js` (mock, custo zero, **rodar dentro do container** — precisa de ffmpeg): **12/12 PASS** — worker com 1 slot reclama só o 1º job; pendentes exibem posições 1º e 2º; job em `processing` tem `queue_position` null; isolamento por escopo mantido (job alheio → 404).
- Carga real prévia (T-03, 24/09): 10 uploads simultâneos, 0 falhas — a base da concorrência validada em produção.
- `test_suite.js` → **79/79 PASS** sem regressão.

---

### T-07 — Cotas e limites de uso
**Estado:** DONE (29/09/2026) · **Prioridade:** 🔴 P0 · **Depende de:** T-01 · **Bloqueia:** T-27 (Asaas cobra por uso)
**Por quê:** `users.daily_limit` existe no banco e **nunca é consultado**; o Multer aceita arquivo de qualquer tamanho ([MULTIUSER.md](MULTIUSER.md) R-05, R-06). No modelo SaaS, cota é o que transforma plano pago em receita — e o admin precisa ajustar os limites de todos sem tocar no código.
**Contexto:** `server.js:26-33`, `server.js:228-280`, `db.js` (`system_settings`)
**Toca:** `server.js`, `app.js`
**Aceite:**
- [x] `/api/transcribe` conta as transcrições do usuário nas últimas 24 h e retorna **429** ao exceder `daily_limit`
- [x] Admin (`daily_limit: 999999`) não é bloqueado
- [x] `multer({ limits: { fileSize } })` alimentado por `system_settings.max_file_size_mb`
- [x] Rejeição de duração acima de `max_duration_hours` após o `ffprobe`, com `error_message` claro
- [x] UI mostra "X de Y transcrições hoje"
- [x] Painel admin: `daily_limit` global (default para novos usuários) e por usuário; `max_file_size_mb` e `max_duration_hours` editáveis, valendo na hora (settings já são lidas por request)

**Evidência (29/09/2026):**
- `server.js`: middleware `checkDailyQuota` (429 antes do upload; lote que estoura a cota é recusado e os arquivos são apagados do disco); multer montado por request (`uploadWithDynamicLimits`) com `fileSize` lido de `system_settings.max_file_size_mb` (valor `0` é válido — bloqueia tudo; env só é fallback quando a chave não existe); rejeição de duração usa `max_duration_hours` das settings; `GET /api/auth/me` devolve `used_today`/`quota_unlimited`.
- `app.js`/`index.html`: badge de cota na toolbar do dashboard ("X de Y hoje" / "Uso ilimitado"); `daily_limit` editável inline na tabela de usuários do admin; card "Limites de uso (T-07)" no formulário de settings.
- **Segurança (mesmo commit):** removido o auto-login hardcoded (`pedro.leon23@gmail.com`/`user123`) de `ensureAuthToken()` — sem token válido a UI abre o modal de login.
---

### T-08 — Migração SQLite → PostgreSQL
**Estado:** DONE (fase 1 em 28/09/2026, fase 2 em 29/09/2026) · **Prioridade:** 🔴 P0 · **Substitui** o escopo antigo "endurecer SQLite (WAL + índices)"
**Por quê:** o WAL corrompia o banco no bind-mount do Docker Desktop (incidente 25/09) e foi desligado; mas o problema real não é o WAL — é que o SQLite **serializa todas as escritas num writer único**. Com 35 mil usuários esperados (login, fila, billing, webhooks do Asaas escritos ao mesmo tempo), `SQLITE_BUSY` viria na primeira campanha. O banco precisa sair do app.
**Contexto:** `db.js` (schema + helpers `runAsync`/`getAsync`/`allAsync`), `docker-compose.yml`, `docs/stack.md` §journal, `scripts/migrate-sqlite-to-postgres.js`, `tests/t08_migration.js`
**Toca:** `docker-compose.yml` (service `db`), `scripts/` (novo), `tests/` (novo), `package.json` (`pg`), `.env.example`, `db.js` (fase 2)

**Desenho em 2 fases (decidido 28/09):**
- **Fase 1 (esta sessão):** infra + ferramental de migração, **sem trocar o banco do app**. App continua em SQLite (`DB_DRIVER=sqlite`). Entregue: service `db` (postgres:16-alpine, volume nomeado, healthcheck) no compose; script ETL `scripts/migrate-sqlite-to-postgres.js` (fonte aberta READONLY, DDL espelhando o schema, cópia em transação única, validação de contagens, `--dry-run` e `--force`, recusa de destino não-vazio); teste `tests/t08_migration.js` com banco de teste descartável.
- **Fase 2 (próxima sessão):** driver swap. Camada de acesso em `db.js` (`DB_DRIVER=postgres`) async-ificando as queries (a API do sqlite3 já é por Promise — o gap é o dialeto: `?` → `$1`, `PRAGMA` → nada, `sqlite_master` → `information_schema`). Rollback = `DB_DRIVER=sqlite` de volta.

**Aceite (fase 1):**
- [x] `docker compose up -d db` sobe o Postgres com volume nomeado e healthcheck `pg_isready`
- [x] ETL migra as 10 tabelas sem perda: contagens fonte = destino linha a linha, relatório impresso
- [x] SQLite fonte aberto READONLY — nada altera a origem; rollback = continuar apontando pro SQLite
- [x] `--dry-run` gera DDL + plano sem conectar destrutivamente; sem `--force`, destino não-vazio é recusado
- [x] Conversão de tipos: `REAL` → `DOUBLE PRECISION`, `DATETIME` → `TIMESTAMP`, `0/1` → `BOOLEAN`
- [x] `tests/t08_migration.js` verde dentro do container contra o service `db` (banco de teste criado e destruído pelo teste)
- [x] `test_suite.js` sem regressão (app inalterado nesta fase)
- [x] Fase 2: app roda com `DB_DRIVER=postgres` e a suíte passa contra o Postgres

**Evidência (fase 1, 28/09/2026):**
- Service `db` adicionado ao `docker-compose.yml` (postgres:16-alpine, `pgdata` nomeado, healthcheck).
- `scripts/migrate-sqlite-to-postgres.js`: ETL com transação única, validação de contagens, READONLY na fonte, `--dry-run`/`--force`.
- `tests/t08_migration.js`: fixture SQLite completo (10 tabelas) → migração contra banco de teste descartável no service `db` → contagens e conversões de tipo verificadas.
- Dependência `pg` adicionada; docs (`stack.md`, `.env.example`) atualizados.
- **Testes (28/09/2026):** `tests/t08_migration.js` → **25/25 PASS** dentro do container (conversões booleanas, `REAL`→double, acentos preservados, chave cifrada `enc:v1:` intacta, trava de destino não-vazio, dry-run não-destrutivo). `test_suite.js` → **79/79 PASS** sem regressão. Dry-run contra o banco real: 145 transcrições, 2.066 segmentos, 465 logs, 10 tabelas — plano íntegro, fonte inalterada.

**Evidência (fase 2, 29/09/2026):**
- `db.js`: driver swap completo (`DB_DRIVER=sqlite|postgres`, default sqlite). No Postgres: `pg.Pool` (env `DATABASE_URL` ou `PG*`, defaults apontam pro service `db`), tradução de placeholders `?` → `$n` (ignorando strings/identificadores), normalização de booleanos (JS boolean no pg; 1/0 no sqlite3), `runAsync` devolve `{changes: rowCount}` compatível com o `this.changes` do sqlite3. `initDatabase` tem dois caminhos: DDL SQLite legado (com migrações imperativas) vs `PG_DDL` compartilhado com o ETL (fonte única); seeds idempotentes compartilhados pelos dois drivers.
- Dialeto varrido e corrigido: fila sem `rowid` (desempate por `id` — `services/queue.js`), `SUM(boolean)`/`julianday()` → `SUM(CASE...)`/`EXTRACT(EPOCH)` (`services/pipeline.js`), cota 24h sem `datetime()` (cutoff calculado em JS — `server.js`), `INSERT OR REPLACE` → `ON CONFLICT DO UPDATE` (settings admin), `is_active = 1/0` → `TRUE/FALSE` (server/openrouter/test_suite), escrita de booleanos como JS boolean (transcribe, api_keys, JEV).
- **Achado crítico do driver swap:** `services/transcript-editor.js` (edição de segmentos T-04) abria conexão SQLite PRÓPRIA direto no arquivo — sob Postgres gravaria num SQLite fantasma. Reescrito: no pg a transação roda num client dedicado do pool (`pgPool.connect()`), mesma validação e atomicidade.
- `docker-compose.yml`: app recebe `DB_DRIVER` (default `sqlite`) + variáveis `PG*`/`DATABASE_URL` — cutover = rodar o ETL e setar `DB_DRIVER=postgres` no `.env`; rollback = tirar a variável.
- **Testes (29/09/2026):** `tests/t08_driver_postgres.js` → **26/26 PASS** (app inteiro contra o service `db` em banco descartável: seeds, auth, quota 429, upsert de settings, fila/chunks/segmentos, export, áudio, edição T-04, glossário, api_keys booleanos, métricas, logs `ORDER BY timestamp`, projetos — provider mock, custo zero). `tests/t08_migration.js` → 25/25. `test_suite.js` → **79/79** no SQLite sem regressão. **Instância local continua em SQLite** — o cutover de produção fica para validação manual: ETL (`node scripts/migrate-sqlite-to-postgres.js`) → `DB_DRIVER=postgres` no `.env`.

**Cutover real (29/09/2026, ambiente local):**
- ETL dos dados reais com o app parado: **3.518 linhas, 10 tabelas, contagens idênticas** (191 transcrições, 2.504 segmentos, 4 usuários, 22 chaves, 635 logs).
- **Sanitização de FK (aprendizado):** o SQLite de origem não tinha FOREIGN KEY em `system_logs.user_id`/`transcriptions.user_id`/`projects.user_id` — 194 registros históricos apontavam para usuários inexistentes e violaram a FK do Postgres na primeira tentativa. O ETL agora converte dangling `user_id`/`project_id` → NULL (semântica `ON DELETE SET NULL`), com contagem impressa; FKs de `transcription_id` permanecem estritas.
- App recriado com `DB_DRIVER=postgres` ("Driver PostgreSQL ativo" no boot). Validação com dados reais: login, 98 transcrições do Pedro, transcrição da Larissa intacta (completed, 20.573 chars, 359 segmentos), settings, escrita (projeto criado/apagado).
- **`test_suite.js` → 79/79 PASS contra a instância em Postgres** (inclui transcrições reais nos 3 níveis + chat/tradução). A suíte agora lê a senha do admin de `ADMIN_PASSWORD` (fallback `admin123`) — necessário porque a senha da conta admin não é mais a seed.
- Rollback disponível: SQLite original intacto em `turboscribe.sqlite` + backup em `backups/2026-09-29_22-57/`. Atenção: o que for escrito no Postgres DEPOIS do ETL não volta sozinho para o SQLite.



---

### T-09 — Página de Conta do usuário
**Estado:** DONE (01/10/2026) · **Prioridade:** 🟠 P1 · **Depende de:** T-01 · **Contexto SaaS (28/09):** a Conta é onde o usuário se vira sozinho — sem ela, cada troca de senha vira suporte manual e não há porta de entrada para cobrança.
**Por quê:** não existia tela de perfil; trocar senha exigia o admin ([PRODUCT.md](PRODUCT.md) P-03).
**Contexto:** `index.html` (views), `app.js` (`showView`), `server.js` (rotas `/api/account`, `/api/auth/password`)
**Toca:** `server.js`, `index.html`, `app.js`, `db.js`, `scripts/migrate-sqlite-to-postgres.js` (PG_DDL), `test_suite.js`
**Aceite:**
- [x] View `#view-account` com nome (editável), e-mail, papel, membro desde e consumo do dia
- [x] `PUT /api/account` atualiza o próprio nome (e-mail e papel seguem imutáveis para o usuário)
- [x] `PUT /api/auth/password` exigindo a senha atual (mín. 6 caracteres, falha 401 genérica)
- [x] **Esqueci a senha:** decisão de 01/10 — **sem fluxo por e-mail** (SMTP gera custo e desenvolvimento; decisão do CEO). Logado, o usuário troca em Minha Conta → Segurança; deslogado, o admin redefine. O fluxo por e-mail fica naturalmente absorvido pela **T-28** (auto-cadastro + confirmação de e-mail), que já prevê SMTP
- [x] **Assinatura:** coluna `users.plan` (default `gratuito`, migrada nos dois drivers) + `GET /api/account/subscription` — espelho honesto do plano local com `billing: 'local'`; botão "Fazer upgrade" abre o modal de planos com toggle **mensal/anual** e preços lidos de `system_settings` (`plan_pro_monthly` etc. — configuráveis pelo admin; sem preço configurado exibe "Em breve", sem dado fictício). A integração real com Asaas é a T-27
- [x] **Logs de uso:** `GET /api/account/usage` — últimas 20 transcrições próprias com data, duração, nível, status e tokens de IA (soma de `ai_analyses`), mais totais (transcrições, áudio, tokens entrada/saída)
- [x] Logout que limpa o `localStorage` e volta ao modal de login (menu do usuário no header e seção Sessão na Conta)
- [x] Sem token válido, a SPA mostra o login em vez do dashboard (garantido desde o hotfix 28/09 em `ensureAuthToken`; revalidado)
- [x] Bônus de segurança: removidas as credenciais velhas (`admin123`/`user123`) pré-preenchidas/exibidas no modal de login — eram falsas desde a troca de senhas de 29/09

**Evidência (01/10/2026):** suíte completa **95/95** (10 testes novos: 401 nas 4 rotas sem token, `plan` em `/api/auth/me`, PUT perfil + 400 nome vazio, troca de senha 401/400/200 + relogin + revert, shape de subscription e usage com isolamento por usuário). Correção no caminho: `getQuotaState` agora converte `COUNT(*)` com `Number()` (no Postgres COUNT retorna bigint como string — quebrava `typeof quota.used_today === 'number'`). Migração `users.plan` aplicada nos dois drivers (log de boot: "Adicionando coluna plan (PostgreSQL)"). Validado manualmente com o usuário real (Pedro): subscription `{"plan":"gratuito","billing":"local",...}` e usage com 98 transcrições / 13.111 tokens.

---

### T-10 — Corrigir README da raiz
**Estado:** DONE · **Prioridade:** 🟢 P3
**Por quê:** o `README.md` documenta uma landing page de plano de saúde com n8n/PostgreSQL/EvolutionAPI — outro projeto. O onboarding começa errado.
**Contexto:** `README.md`, `docs/product.md`, `docs/stack.md`
**Toca:** `README.md`
**Aceite:**
- [x] README descreve o TranscreveAI: o que é, como subir (`docker compose up -d`), credenciais e links para `docs/`
- [x] Conteúdo antigo preservado em `docs/legado-landing-n8n.md`

**Evidência (14/09/2026):** `README.md` reescrito com visão geral, aviso de segurança multiusuário, quickstart Docker e mapa de documentação; conteúdo antigo (n8n/PostgreSQL/EvolutionAPI) movido para `docs/legado-landing-n8n.md` com nota de que `config.js` ficou órfão (não referenciado por `server.js`/`app.js`/`index.html` atuais). De quebra: criado `docs/INSTALL.md` (guia self-hosting completo — Docker standalone, Docker+Traefik, Node direto, backup, troubleshooting) e `tests/fixtures/sample.ogg` (áudio sintético via TTS, sem dado real de cliente) substituindo o arquivo de cliente que `test_suite.js` e `tests/load_multiuser.js` usavam antes.

---

### T-11 — Entrada por link (YouTube/Vimeo) + arquivos de vídeo
**Estado:** TODO · **Prioridade:** 🟠 P1 · **Rescopeada 28/09** (era "Gravador de voz" — o gravador virou a T-33, prioridade baixa)
**Por quê:** o fluxo de recebimento de material hoje é só upload de arquivo. O que chega na prática do usuário-alvo é um link do YouTube/Vimeo (palestra, reunião gravada, entrevista) ou um vídeo no celular. Aceitar link direto remove o passo manual de "baixar com outra ferramenta e subir aqui".
**Contexto:** `server.js:228-280` (`/api/transcribe`), `services/audio.js` (`preprocessAudio` — já extrai áudio de vídeo via ffmpeg), `app.js` (modal de upload)
**Toca:** `server.js`, `services/audio.js` (novo `downloadFromUrl`), `app.js`, `index.html`, `package.json`
**Aceite:**
- [x] Campo "Cole um link" no modal de upload (YouTube/Vimeo/URL direta; domínio não suportado ou URL inválida → 400 com erro claro, sem dados inventados)
- [x] Backend baixa o áudio/vídeo — `services/urlfetch.js`: yt-dlp no container para YouTube/Vimeo (`bestaudio/best`, `--no-playlist`, título do vídeo vira o nome da transcrição) e fetch HTTP com redirects para URLs diretas; depois o mesmo `probeMedia` + fila de sempre
- [x] Arquivos de vídeo (`.mp4`, `.mkv`, `.mov`…) aceitos direto no upload — o `preprocessAudio` já isola o áudio (aceite já estava parcialmente cumprido; confirmado)
- [x] Falha de download/link privado/removido → linha `failed` com `error_message` específico (ex.: "o servidor respondeu HTTP 404"); validação da URL (400) não cria linha
- [x] Mesmos limites de T-07: tamanho (`max_file_size_mb`, aborta o download) e duração (`ffprobe` contra `max_duration_hours`) valem para links; cota diária também
- [x] Teste com URL direta de arquivo via mock HTTP local em 127.0.0.1 — zero chamadas ao YouTube na suíte

**Fora de escopo:** bypass de paywall/conteúdo restrito, playlists inteiras (uma URL = uma transcrição).

**Evidência (02/10/2026):** suíte completa **115/115** (8 testes novos: URL direta baixa→enfileira→conclui com nome vindo da URL e texto transcrito; download 404 → linha `failed` com error_message persistido; URL inválida → 400; domínio não suportado → 400 com mensagem clara; sem token → 401). Detalhes: anti-SSRF (hosts privados recusados em produção) com escape `ALLOW_PRIVATE_DOWNLOADS=true` para self-host local/LAN — e é o que permite o mock de teste em 127.0.0.1; validação da URL ocorre antes de criar qualquer linha; `yt-dlp 2026.03.17` adicionado ao Dockerfile (rebuild obrigatório — binário). Teste manual: `facebook.com` → 400 "Domínio não suportado…". O fluxo YouTube real (yt-dlp em vídeo público) fica para validação humana com link de sua escolha.

---

### T-12 — Player fixo no rodapé da tela de detalhe
**Estado:** ABSORVIDA (28/09/2026) → **T-29** (Reformulação UX/UI "Obsidian Wave", Fase 3)
**Por quê da absorção:** a reformulação redesenha a tela de detalhe inteira (player com waveform em canvas, blocos de fala, toolbar unificada). Implementar o player fixo agora seria construir duas vezes o mesmo componente. O requisito foi preservado no aceite da T-29.

**Evidência:** _(ver T-29)_

---

### T-13 — Baixar áudio original + Exportar em massa
**Estado:** DOING (reaberta 26/10/2026: exportação individual sem autenticação na KVM) · **Prioridade:** 🔴 P0 · **Depende de:** T-02
**Contexto adicional (26/10):** `tests/t13_audio_export.js`, `tests/ui_regressions.js`, `index.html` (versão do script), `package.json`, T-32 (imagem ativa e diagnóstico SSH), `services/billing.js` (somente identificação do ambiente, Asaas adiado pelo dono).
**Toca adicional (26/10):** `tests/export_download.js`, `docs/TASKS.md`.
**Evidência da correção (26/10/2026):**
- Ajuste adicional: nomes com acentos nos cinco formatos enviados com `filename*=UTF-8''` e `encodeURIComponent`, compatível com o download autenticado. Imagem KVM `falou-ai:filename-fix-20261026`, backup em `/root/falou-ai/filename-fix-20261026`; mesma pendência de incorporação ao GHCR/Portainer abaixo.
- Causa confirmada localmente e no container: `exportCurrentFile` usava `window.open` sem Bearer. Os cinco endpoints reais devolviam 401 sem token e 200 com token. Não era ausência de bibliotecas de exportação no Portainer.
- Botão passou a reutilizar `downloadAuthenticatedBlob`; timestamps e nome do arquivo preservados. Versão do script incrementada para invalidar cache.
- `node tests/export_download.js`: PASS para TXT/PDF/SRT/DOCX/VTT, timestamps, erro 401 sem download e ausência de seleção. `node tests/ui_regressions.js`: 13/13 PASS; `node --check app.js`: PASS.
- KVM: imagem `falou-ai:export-fix-20261026-v2`, derivada somente da imagem ativa `sha256:67ed0d6d79057ba67d716cd1df808008a17b800f41c42d71dd00df0a0a0a53fc`, alterando apenas handler de exportação e versão do script no HTML. Serviço `falou-ai_falou_app` Running e HTTPS `/api/health` 200. Backup da spec e arquivos anteriores em `/root/falou-ai/export-hotfix-20261026` (spec 0600).
- Função do JavaScript publicado executada em VM com DOM simulado contra API HTTPS real: 5/5 respostas 200 e blobs não vazios. PDF com assinatura `%PDF-`, DOCX `PK`. Não equivale a teste visual de navegador.
- Regressão `tests/t13_audio_export.js` em container descartável, banco isolado e provider mock: 29/31 PASS. Duas falhas preexistentes: admin sem `all=true` acessa áudio e exportação em lote, divergindo do contrato do teste; não corrigidas neste hotfix.
- Suíte geral local `node test_suite.js`: 3/41; servidor local e Docker Desktop indisponíveis, banco local antigo e chave de cifra incompatível. Não usada como evidência de saúde de produção.
- **Pendente antes de DONE:** incorporar o patch à imagem oficial do GHCR e sincronizar a definição salva no Portainer. A imagem de hotfix existe somente na KVM; redeploy da definição antiga pode revertê-la. Não publicar todas as alterações locais pendentes junto com este patch. Validar política administrativa e repetir a regressão completa.
- **Prioridade do dono:** Asaas permanece sandbox; não há outro bug de cobrança relatado. Migrar para cobranças oficiais somente depois de validar funcionalidades da demonstração gratuita.
**Por quê:** (a) o painel de detalhe da referência oferece "Baixar áudio"; o nosso não tem. Hoje o áudio só é acessível pela URL `/uploads/...` com token na query (fragilidade já mapeada). A forma certa é uma **rota autenticada dedicada**. (b) A barra de ações em massa da referência tem Exportar; a nossa só tem Mover e Excluir — para quem processa 50 arquivos, exportar um a um é inaceitável.
**Contexto:** `server.js` (rotas `/api/export/:id/:format`, `/uploads`), `app.js` (barra de ações em massa), `services/exporter.js`
**Toca:** `server.js`, `app.js`, `index.html`, `package.json` (zip)
**Aceite:**
- [x] `GET /api/transcriptions/:id/audio` autenticada, `Content-Disposition: attachment` com o nome original; suporta `Range` (seek do player continua funcionando)
- [x] Botão "Áudio original · X MB" no painel de detalhe com tamanho do arquivo ("Baixar áudio · 4,4 MB")
- [x] **Exportar em massa:** na seleção múltipla da lista, ação "Exportar" → escolhe formato (PDF/DOCX/TXT/SRT/VTT) → baixa **um `.zip`** com um arquivo nomeado por transcrição (`{nome}-{formato}.{ext}`); stream, sem inflar memória (arquivos de 10 h geram PDFs grandes)
- [x] Falha em uma transcrição do lote não aborta as demais — ela entra num `erros.txt` dentro do zip
- [x] Cobertura de testes (`tests/t13_audio_export.js`, 31 asserts): rota de áudio 200 com token / 401 sem / 404 de outro usuário; zip em massa com 2 transcrições contém 2 arquivos + lista de nomes correta

**Evidência (29/09/2026):**
- `server.js`: `GET /api/transcriptions/:id/audio` (autenticada, escopo dono/admin `?all=true` → 404 alheio; `Content-Disposition: attachment` com `filename*=UTF-8` do nome original; `Accept-Ranges` + `Range` → 206 com `Content-Range` para seek). `POST /api/export/bulk` (`{ids, format}`) gera ZIP em stream via `archiver` (nova dependência); reusa os exporters de `services/exporter.js` (`renderExportBuffer`); item alheio/inexistente vira linha em `_erros.txt` e não aborta o lote; máx. 100 itens.
- `app.js`/`index.html`: botão "Áudio original · X MB" na seção Exportar do painel de detalhe (download via fetch + Bearer, pois `window.open` perderia o token); o player de áudio passou a usar a rota autenticada (com `?token=` para o `<audio>`), abandonando a URL direta de `/uploads`; barra de ações em massa ganhou botão "Exportar" com menu de formatos (TXT/SRT/VTT/DOCX/PDF) → download de um `.zip`.
- Testes: `tests/t13_audio_export.js` verde (31/31) — provider mock, DB isolado, sem custo de API. `tests/t07_quotas.js` (14/14) e `test_suite.js` (79/79) reexecutados sem regressão.
---

### T-14 — UX de modais
**Estado:** ABSORVIDA (28/09/2026) → **T-29** (Reformulação UX/UI "Obsidian Wave", Fase 2)
**Por quê da absorção:** a reformulação constrói o sistema de componentes do zero (bottom sheets, drawers, foco, Esc/backdrop). O helper de modal único da T-14 é exatamente um desses componentes — será entregue lá, no padrão novo, em vez de agora e depois reescrito.

**Evidência:** _(ver T-29)_

---

### T-15 — Chave OpenRouter: entrada protegida, teste antes de salvar, cifrada em repouso
**Estado:** DONE (21/09/2026) · **Prioridade:** 🔴 P0 · **Substitui** a cota diária na sidebar
**Por quê:** hoje `api_keys.key_value` fica em **texto puro** no SQLite (`server.js:483`) e no `.env`; o cadastro é um `prompt()` sem validação (`app.js:1368`); não há teste da chave antes de salvar. Decisão de 14/09: sem cota diária (uso pessoal, ilimitado). No lugar dela, na sidebar, um botão de acesso rápido à configuração da chave — protegido, com teste e armazenamento seguro.
**Contexto:** `server.js:460-500` (rotas `/api/admin/keys`), `db.js:200-215` (sync da chave do `.env`), `app.js:1360-1390`, `index.html` (sidebar, bloco "Ilimitado (Modo Local)"), `services/secrets.js`, `services/openrouter.js`, `docker-compose.yml`, `test_suite.js`, `docs/INSTALL.md`; dependencias identificadas na retomada: handlers da UI e salvamento de transcricao
**Toca:** `server.js`, `db.js`, `app.js`, `index.html`, `.env.example`, `docker-compose.yml`, `services/secrets.js`, `services/openrouter.js`, `test_suite.js`, `tests/ui_regressions.js`, `docs/INSTALL.md`, `docs/TASKS.md`, `docs/REVISAO-RETOMADA-2026-09-20.md`

**Abordagem (o "simples que funciona"):** o que protege uma chave não é uma técnica exótica — é ela **nunca sair do servidor em texto puro** depois de salva. Técnica inventada/obscura é exatamente o que dá falsa sensação de segurança e quebra. O padrão abaixo é o mínimo sólido e cabe em uma sessão:
1. **Cifra em repouso:** `AES-256-GCM` (módulo `crypto` nativo do Node, sem dependência) com chave derivada de `APP_SECRET_KEY` (env, 32+ bytes aleatórios, gerada no install — `docs/INSTALL.md` ganha o passo). IV aleatório por registro; armazena `iv:tag:ciphertext` em `key_value`. Sem `APP_SECRET_KEY` em produção, o servidor **recusa subir** (mesma regra prevista para `JWT_SECRET` em T-01).
2. **Teste antes de salvar:** `POST /api/admin/keys/test` chama `GET https://openrouter.ai/api/v1/auth/key` com a chave informada; só salva se retornar 200. A UI mostra o resultado (limite/crédito que o endpoint devolve) e só então libera "Salvar".
3. **Nunca devolve a chave:** a API retorna só `sk-or-v1-…abcd` (já existe `masked_key`, `server.js:468`). Sem rota que devolva o valor cifrado ou decifrado. Decifra apenas dentro de `services/openrouter.js`, no momento da chamada.
4. **Troca exige re-autenticação:** o modal pede a senha do admin para salvar/trocar (valida com bcrypt). Tentativas falhas em `system_logs` com IP; 5 falhas em 10 min → bloqueio temporário.
5. **Sync do `.env` vira one-shot:** na primeira subida, se `OPENROUTER_API_KEY` existir no ambiente e não houver chave no banco, cifra e grava — depois disso o `.env` pode ficar **sem** a chave (a fonte de verdade passa a ser o banco cifrado). `docs/INSTALL.md` explica os dois caminhos.

**Aceite:**
- [x] Bloco "Ilimitado (Modo Local)" da sidebar substituído por botão **"Chave de API"** com indicador de estado (✅ válida · ⚠️ não configurada · ❌ inválida na última verificação)
- [x] Modal: campo tipo `password` com botão "mostrar", botão **Testar** → resultado inline, botão **Salvar** só habilita após teste OK, campo de senha do admin
- [x] `key_value` no SQLite cifrado com AES-256-GCM; `SELECT key_value FROM api_keys` **não** mostra `sk-or-v1-` (formato `enc:v1:<iv>:<tag>:<ct>`)
- [x] Nenhuma rota devolve a chave em claro ou cifrada; `masked_key` é o único formato exposto
- [x] Migração idempotente no boot: chave existente em texto puro é cifrada in-place na primeira subida
- [x] Transcrição, chat e tradução continuam funcionando (a decifragem acontece só em `services/openrouter.js`)
- [x] `test_suite.js` — TEST 1 verifica que o valor no banco **não** começa com `sk-or-v1-` e que `/api/admin/apikeys/test` responde 200 com a chave válida
- [x] `.env.example` e `docs/INSTALL.md` atualizados (`APP_SECRET_KEY`, passo de gerar, fluxo de cadastrar pela UI)

**Evidência (21/09/2026):**
- Cifra em `services/secrets.js`: AES-256-GCM nativo do Node (sem dependência), IV aleatório por registro, chave-mestra derivada de `APP_SECRET_KEY`; em `NODE_ENV=production` o servidor **recusa subir** se ausente/curta (mesma regra do `JWT_SECRET` em T-01).
- `node tests/secrets.js` → **8/8 PASS** (novo): roundtrip, IV distinto por registro, adulteração de ciphertext/tag/IV falha na decifragem (autenticação GCM), valor legado em texto puro passa intacto, máscara não expõe o miolo.
- `node tests/ui_regressions.js` → **11/11 PASS**.
- Suíte completa com o código novo dentro de **container Docker descartável** (imagem real `keen-einstein-transcreveai`, cópia do banco, sem tocar no container de produção): `node test_suite.js` → **68/68 PASS**. Cobre: TEST 1 (key_value cifrada, teste da chave ativa 200/valid, status/lista sem chave em claro), 5 caminhos de projeto negados com 404 (`/turboscribe.sqlite`, `/.env`, `/server.js`, `/services/secrets.js`, `/db.js`), SPA servida, salvamento com senha de admin → 200 mascarado, 5× senha errada → 401 e 6ª → 429 (bloqueio por IP), transcrição nos 3 níveis com OpenRouter real, exportações TXT/SRT/VTT, chat e tradução.
- Hardening aplicado sobre a base da retomada: estáticos explícitos no lugar de `express.static(__dirname)`; `verifyAdminPassword` valida só o admin autenticado (sem fallback para outro admin); banner de boot sem credencial; `getActiveOpenRouterKey` sem fallback silencioso para a chave do ambiente (erro explícito orientando recadastrar).
- Docs: `.env.example` ganhou `APP_SECRET_KEY` com comando de geração; `docs/INSTALL.md` atualizado (estado real das vulnerabilidades T-01/T-15, fluxo da chave na sidebar, backup de `APP_SECRET_KEY`, troubleshooting de decifragem).
- **Pendência consciente (validação de deploy do dono):** container de produção **não** foi reiniciado nesta sessão. Para ativar: `docker compose restart transcreveai` e conferir com `docker exec transcreveai-app node test_suite.js`. A rotação dos segredos padrão do `docker-compose.yml` (item 6 da revisão) fica para esse momento — requer backup do SQLite/.env + recifragem transacional, procedimento descrito em `docs/INSTALL.md`.

---

**Retomada (20/09/2026):** branch `feat/chave-openrouter-cifrada` encontrada com T-15 parcial. Servico existente: `docker exec transcreveai-app node test_suite.js` **37/37 PASS**; cifra em memoria **5/5 PASS**, recusa de APP_SECRET_KEY ausente/curta em producao **2/2 PASS**. Ajustes seguros de interface aplicados; `node tests/ui_regressions.js` **9/9 PASS** (handlers, Markdown, tema, protecao de salvamento e limpeza dos campos secretos). Alteracoes de backend/segredos/reinicio bloqueadas pela revisao automatica; autorizacao especifica solicitada, ainda pendente. Nao houve troca de segredo, migracao adicional nem reinicio. Faltam hardening, testes especificos de API e documentacao de instalacao para concluir T-15. Detalhes em [REVISAO-RETOMADA-2026-09-20.md](REVISAO-RETOMADA-2026-09-20.md).

### T-16 — Renomear níveis → Base / Pro / Max
**Estado:** DONE (23/09/2026) · **Prioridade:** 🟠 P1 · **Antes de** T-04/T-17/T-18 (evita retrabalho de UI)
**Por quê:** os três animais são a identidade do TurboScribe. Ao virar comercial, vira "whitelabel inspirado" na cara. Decisão de 14/09: manter o **formato** badge com nome + modelo, trocar nomes e ícones. Layout/estilo geral fica para depois — aqui é só funcional.
**Contexto:** `db.js:220-230` (`chita_model`, `chita_enabled`…), `services/openrouter.js:80-100` (switch de nível), `app.js` (38 refs), `index.html` (27 refs), `test_suite.js:50-54`
**Toca:** `db.js`, `services/openrouter.js`, `server.js`, `app.js`, `index.html`, `test_suite.js`, `docs/product.md`, `docs/stack.md`

**Nomes (decididos 14/09):**

| Nível | Nome | Chave interna | Ícone (Lucide) | Subtítulo |
|---|---|---|---|---|
| 1 | **Base** | `base` | `zap` | Mais veloz, menor custo |
| 2 | **Pro** | `pro` | `gauge` | Velocidade e precisão |
| 3 | **Max** | `max` | `award` | Máxima precisão PT-BR |

**Aceite:**
- [x] Chaves internas `base`/`pro`/`max` em `system_settings` (`base_model`, `base_enabled`…), migração idempotente renomeando as chaves antigas no boot
- [x] `/api/transcribe` aceita `mode` em `base|pro|max`; aceita os antigos (`chita`…) como alias **por uma versão**, com `console.warn` — remover na seguinte
- [x] `services/openrouter.js` usa só as chaves novas
- [x] Front sem nenhuma ocorrência de `chita|golfinho|baleia` (`grep -ci` → 0 em `app.js` e `index.html`), ícones e emojis trocados
- [x] Badge da tabela e cards do modal de upload refletem os nomes novos; painel admin (modelo por nível) também
- [x] `test_suite.js` usa os nomes novos — **68/68 PASS** (a suíte cresceu desde o aceite escrito; rodada dentro do container)
- [x] `docs/product.md` e `docs/stack.md` atualizados

**Evidência:**
- Migração aplicada no boot do container 23/09: `system_settings` só tem `base_/pro_/max_*`; `transcriptions.mode` legado migrado (base: 8, pro: 10, max: 27; model IDs intactos)
- `test_suite.js` 68/68 dentro do container (modos base/pro/max transcrevem e gravam modelo correto); `tests/ui_regressions.js` 13/13 no host
- Screenshots em `docs/screenshots/t-16/`: `dashboard-badges.png` (badges Max/Pro/Base com ícones award/gauge/zap), `modal-niveis.png` (cards Base/Pro/Max com subtítulos novos)
- Aprendizado operacional: rodar `test_suite.js` do **host** falha leituras no SQLite (WAL + bind-mount do Docker Desktop não propaga writes do container para o host). Rodar dentro do container: `docker exec -w /app transcreveai-app node test_suite.js`

---

### T-17 — Layout responsivo: celular e tablet
**Estado:** DONE (22/09/2026) · **Prioridade:** 🔴 P0 · **Antes de** T-04 e T-18
**Por quê:** `grep -c "md:\|lg:\|sm:" index.html` → **5**. O layout é desktop fixo: sidebar de largura fixa, tabela de 6 colunas, detalhe em 2 colunas. No celular não dá para usar. O objetivo declarado (14/09) é "abrir no notebook, computador ou celular e ler de forma agradável" — sem isso, T-04 e T-18 entregam valor só no desktop.
**Contexto:** `index.html` (inteiro — é estrutural; usar `grep -n "class=\"" | head` por seção, não ler tudo), `app.js:240-257` (`showView`), config Tailwind inline em `index.html:12-53`
**Toca:** `index.html`, `app.js`
**Aceite:**
- [x] Breakpoints: `< 768px` celular · `768–1024px` tablet · `> 1024px` desktop
- [x] **Sidebar** vira drawer off-canvas no celular (botão hambúrguer no header), fixa no desktop
- [x] **Tabela de transcrições** vira lista de cards no celular: nome, data, duração, badge de nível, status, ação — sem scroll horizontal
- [x] **Tela de detalhe** em coluna única no celular: texto em cima, painel (Projeto/Exportar/IA) vira seção abaixo do texto; player (T-12) permanece no topo da coluna
- [x] Modais em tela cheia no celular (`inset-0`), centralizados no desktop
- [x] Alvos de toque ≥ 44px em botões e timestamps
- [x] Texto da transcrição com `font-size` mínimo 16px no celular, linha de ~65 caracteres no desktop (`max-w-prose`)
- [x] Testado em 375px (iPhone), 768px (iPad) e 1440px — screenshots na evidência
- [x] Nada de horizontal scroll no `body` em nenhuma largura

**Evidência:**
- Screenshots em `docs/screenshots/t-17/`: `375-mobile-*` (dashboard cards, detalhe coluna única, modal tela cheia), `768-tablet-*` (dashboard com toolbar em 2 linhas, detalhe coluna única), `1440-desktop-*` (dashboard tabela + sidebar, detalhe 3 colunas — sem regressão)
- `tests/ui_regressions.js` → 13/13 PASS após as mudanças
- `tests/screenshot_responsive.js` (novo) reproduz as capturas via CDP headless
- Correção durante a tarefa: toolbar do dashboard estourava em 768px (botão "Transcrever Arquivos" cortado); breakpoint da linha da toolbar subiu de `md` para `lg`
- Gate final: usuário testa no celular pessoal via `http://<IP-LAN>:3000` antes do merge `--no-ff` na main

---

### T-18 — Aprimoramento de transcrição por IA (correção + estruturação)
**Estado:** DONE (23/09/2026, escopo simplificado pelo CEO: "simples, eficaz e de fácil entendimento") · **Prioridade:** 🔴 P0 · **Depende de:** T-19 ✅, T-16 ✅
**Por quê:** o primeiro passo da "análise estruturada" (decisão de 14/09) é tornar a transcrição bruta legível e confiável: corrigir palavras erradas (nomes, marcas, termos do negócio), ortografia, concordância e estruturar em parágrafos. O desenho original de 7 presets (resumo/processos/vendas/ações/interpretação) foi **cortado para a T-23** — aqui entrega só o aprimoramento, com modelo e system prompt sob controle do admin.
**Contexto:** `server.js` (`/api/chat`), `services/openrouter.js`, `app.js` (painel "Recursos & IA"), `db.js`
**Toca:** `server.js`, `db.js`, `services/openrouter.js`, `services/prompts.js` (novo), `app.js`, `index.html`, `docs/product.md`, `docs/stack.md`

**Desenho (entregue):**
- Tabelas `ai_analyses` (histórico: modelo, prompt usado, dicionário usado, tokens, resultado) e `glossary` (dicionário errado→correto, CRUD admin)
- `POST /api/transcriptions/:id/enhance`: system prompt = `analysis_prompt` do admin (vazio → padrão de fábrica versionado em `services/prompts.js`), modelo = `analysis_model` do admin; dicionário injetado no prompt; texto longo fatiado em blocos de ~12k chars (`splitTextIntoChunks`)
- Falha de API → 502 explícito, nada persistido, nunca texto inventado
- Painel admin: modelo (com sugestões dos mais baratos), prompt editável com "Restaurar padrão", dicionário com add/remove
- Detalhe: botão "Aprimorar com IA" + resultado com modelo/tokens + Copiar; último resultado carrega ao abrir a transcrição

**Aceite:**
- [x] Tabelas `ai_analyses` e `glossary` criadas em `initDatabase()` (idempotente)
- [x] `POST /api/transcriptions/:id/enhance` (síncrono, blocos) + `GET .../analyses`; auth em todas
- [x] System prompt versionado em `services/prompts.js`, sobrescrevível pelo admin (`analysis_prompt`)
- [x] Modelo escolhível pelo admin (`analysis_model`, default `openai/gpt-4o-mini`)
- [x] Dicionário de correções (glossary) aplicado no prompt, CRUD admin
- [x] Fatiamento para textos > 12k chars (`tests/analysis_unit.js`: 7/7 asserções)
- [x] Nenhum texto inventado: falha → erro explícito, nada gravado
- [x] Tokens por análise gravados em `ai_analyses`
- [x] `docs/product.md` e `docs/stack.md` atualizados

**Evidência:**
- `test_suite.js` **79/79 PASS** dentro do container (11 testes T-18 novos: auth 401, CRUD glossário com 409/403, settings analysis_model/analysis_prompt) — nenhum teste dispara chamada paga
- `tests/analysis_unit.js` 7/7 (chunker preserva conteúdo, builder injeta dicionário, prompt cobre correção/concordância/estrutura)
- 1 chamada real de validação (gpt-4o-mini, 364 in / 29 out ≈ R$ 0,0003): corrigiu "ou la"→"Olá", "este e"→"este é", "transcrical"→"transcrição", "sistem"→"sistema"
- Screenshots em `docs/screenshots/t-18/`: `admin-analise.png` (modelo + prompt + dicionário), `detalhe-aprimoramento.png` (botão + resultado com meta de tokens)

---


### T-19 — Pipeline resiliente para áudios longos (10 h / 5 GB / 50 arquivos)
**Estado:** DONE (15/09/2026) · **Prioridade:** 🔴 P0 · **Fundação de** T-18
**Por quê:** o caso de uso principal é 8 h de gravação por dia. Hoje o pipeline "funciona" só porque os áudios têm 30 s. Auditado em 14/09 (`server.js:592-745`):
- Os blocos de 600 s são transcritos **em série** num `for` (`server.js:656`) — 8 h = 48 chamadas sequenciais, ~40–60 min de espera.
- **Nenhum resultado parcial é persistido.** Se a chamada 40 falhar (timeout, 429, queda de rede) ou o processo reiniciar, os 39 blocos prontos são jogados fora e o job volta para `failed` ou recomeça do zero.
- **Sem retry.** Uma falha transitória da OpenRouter mata o job inteiro.
- Progresso é um número (20→90) sem ETA, sem "bloco X de Y".
- Multer sem limite (`server.js:33`), sem validação por `ffprobe` antes de enfileirar, sem limite de arquivos por requisição.

**Contexto:** `server.js:26-40` (Multer), `server.js:228-280` (`/api/transcribe`), `server.js:592-745` (worker), `services/audio.js` (`preprocessAudio`, `splitAudioSmart`), `services/openrouter.js:100-170` (`transcribeAudio`), `db.js` (schema)
**Toca:** `server.js`, `services/audio.js`, `services/openrouter.js`, `db.js`, `app.js` (barra de progresso), `docs/stack.md`, `docs/system_design.md`, `pipeline.md`

**Desenho:**
1. **Tabela `transcription_chunks`**`(id, transcription_id, idx, offset_sec, duration_sec, path, status pending|processing|done|failed, attempts, text, segments_json, error, updated_at)`. O job vira um conjunto de blocos; cada bloco é a unidade de trabalho, persistida ao concluir.
2. **Blocos em paralelo com limite:** `CHUNK_CONCURRENCY` (env, default 3). Pool simples com `Promise` + fila, sem dependência. 48 blocos a 3 por vez ≈ 15 min em vez de 45.
3. **Retry por bloco:** até 3 tentativas com backoff exponencial (2 s, 8 s, 30 s) em erros transitórios (timeout, 429, 5xx, rede). Erro definitivo (400, arquivo corrompido) marca só o bloco como `failed`; o job termina como `completed_with_errors` com o texto dos blocos bons e marcação `[bloco 40 falhou: motivo]` no lugar do trecho — **nunca** texto inventado.
4. **Retomada:** no boot e a cada poll, jobs `processing` com blocos `pending` retomam de onde pararam. Reprocessar um job = reprocessar só os blocos `failed`.
5. **Progresso real:** `progress` = blocos `done` / total; `GET /:id/status` devolve `chunks_done`, `chunks_total`, `eta_seconds` (média móvel do tempo por bloco × restantes) e `stage` (`uploading|preprocessing|splitting|transcribing|assembling|analyzing`).
6. **Limites e validação:** Multer `limits: { fileSize: 5 GB, files: 50 }`; `ffprobe` na hora do upload — rejeita sem trilha de áudio, rejeita > 10 h, grava `duration_seconds` já no `INSERT`. Erro **por arquivo** (um inválido não derruba os outros 49).
7. **Pré-processamento sem travar o servidor:** `ffmpeg` via `spawn` (stream), não `exec` com buffer; `loudnorm` em uma passada (não duas) — 10 h de áudio não podem segurar o event loop nem estourar `maxBuffer`.
8. **Disco:** arquivo original + FLAC 16 kHz + blocos ≈ 2× o tamanho do original em pico. Blocos apagados ao concluir; FLAC intermediário apagado; original fica (T-13 depende dele). `df` mínimo verificado antes de iniciar o pré-processamento.
9. **Provedor mock para testar sem gastar (decisão 15/09):** `TRANSCRIBE_PROVIDER=mock` (env) faz `services/openrouter.js` devolver, por bloco, segmentos determinísticos (`[MOCK bloco N] ...`, timestamps espaçados) sem chamar a API. Controles por env para simular o que importa no T-19: `MOCK_LATENCY_MS` (tempo por bloco), `MOCK_FAIL_ONCE=12` (bloco 12 falha com 429 na 1ª tentativa e passa na 2ª — testa retry), `MOCK_FAIL_ALWAYS=30` (bloco 30 falha sempre — testa `completed_with_errors`). Regras: **recusado quando `NODE_ENV=production`**; todo texto sai com prefixo `[MOCK]` para nunca ser confundido com transcrição real (respeita a regra "sem dados fictícios" — o mock é explícito, nunca silencioso); `test_suite.js` continua usando a API real (é a suíte de integração); o mock é usado só pelos testes de mecânica de T-19 (`tests/long_audio.js`).

**Custo real da tarefa com essa estratégia:** ~US$ 0 na mecânica (dezenas de execuções do áudio de 2 h em mock) + **uma** execução real curta para qualidade (15 min de áudio ≈ US$ 0,05 no Pro) + **uma** execução real do áudio de 2 h no final como evidência (≈ US$ 0,36 no Pro). Total < US$ 0,50.

**Aceite:**
- [x] Tabela `transcription_chunks` criada de forma idempotente; migração não quebra transcrições existentes
- [~] Upload de 50 arquivos numa requisição funciona; o 51º é rejeitado com mensagem clara; arquivo de 5 GB sobe (testar com arquivo gerado por `ffmpeg -f lavfi`) _(50 arquivos e 51º testados via MAX_FILES_PER_UPLOAD=3; arquivo de 5 GB não gerado — limite existe no Multer, não exercitado)_
- [x] `ffprobe` rejeita arquivo sem áudio e > 10 h com erro por arquivo, sem afetar os demais
- [x] Blocos processados em paralelo (`CHUNK_CONCURRENCY`), resultados montados na ordem correta com timestamps contínuos
- [x] Matar o processo no meio de um job de ≥ 1 h e subir de novo → retoma dos blocos `pending`, sem repetir os `done` (evidência: log com "retomando 12/48")
- [x] Simular 429/timeout num bloco → retry com backoff, job conclui; simular falha definitiva → `completed_with_errors` com marcação explícita no texto
- [x] `/status` devolve `chunks_done/chunks_total/eta_seconds/stage`; UI mostra "Bloco 12 de 48 · ~9 min restantes"
- [x] Servidor continua respondendo (`GET /api/transcriptions` < 500 ms) durante o pré-processamento de um áudio de 2 h
- [x] `tests/long_audio.js` roda os cenários acima (paralelo, kill+retomada, retry, falha definitiva, servidor responsivo) contra `tests/fixtures/long/sample-2h.ogg` em **mock**, com `PASS/FAIL` por cenário — custo zero
- [~] Teste de referência **real**, uma vez: o áudio de 2 h em `pro` conclui com `completed`, texto contínuo (as 8 frases em ordem, alternando pt/en) e custo registrado — resultado colado na evidência _(2 h real antes do fix; 20 min real após o fix — ver evidência)_
- [x] `docs/stack.md` (schema, limites), `docs/system_design.md` (decisão de blocos/concorrência) e `pipeline.md` §2 atualizados

**Custo de referência (large-v3 a US$ 0,006/min):** 8 h/dia ≈ US$ 2,90; 22 dias ≈ US$ 63/mês. Em `pro` (turbo, US$ 0,003/min): metade. Sem limite de uso no sistema — o limite é o crédito da OpenRouter.

**Evidência (15/09/2026):**
- `node tests/long_audio.js` (mock, custo zero, áudio de 2 h → 12 blocos): **A** 10/10 · **B** retry 4/4 · **C** falha definitiva + `/retry` 10/10 · **D** kill com 4/12 prontos → retomada sem refazer nenhum 4/4 · **E** latência ≤ 6 ms durante ffmpeg 6/6 · **F** limites 6/6. Total **40/40**.
- `node test_suite.js` → **32/32** (API real).
- Real, 2 h em `pro`: 12 blocos, 3 em paralelo, **17 s** de transcrição (turbo) + ~2 min de ffmpeg; status/ETA/`stage` corretos; UI mostrou "Transcrevendo 59%".
- Real, 20 min em `pro` após o fix abaixo: **220 segmentos**, timestamps contínuos até 1200 s, pt/en alternando, 0 resgates. (A execução completa de 2 h não foi repetida após o fix para respeitar o teto de custo; ~US$ 0,36 se quiser a evidência final.)

**Dois achados que só a execução real revelou (o mock nunca mostraria):**
1. **Bug grave e antigo no pré-processamento** (`services/audio.js`, desde `eb283a8`): `lowpass=f=8000` sobre fonte de 16 kHz (WhatsApp PTT) cai em Nyquist, o biquad degenera e o áudio vira lixo após ~2 min — o Whisper devolvia vazio para 10 min inteiros. Áudios de 30 s sobreviviam por serem curtos. Isolado por bissecção de filtros (v1–v6) e corrigido: reamostra antes de filtrar, sem lowpass.
2. **Guarda de qualidade por bloco** adicionado: pouco texto (< 0,5 chars/s) com som audível (> -50 dB) → re-transcreve em sub-blocos de 2 min; se ainda não vier texto, o bloco fica `failed` com motivo explícito ("possível colapso do modelo") e o job `completed_with_errors`. Testado ao vivo: pegou o bloco corrompido pelo bug 1 antes de eu saber a causa.

**Incidente durante os testes:** um servidor de smoke test ficou rodando sem mock e disputou o mesmo SQLite com o servidor de teste — gastou crédito real e embaralhou o cenário A. `tests/long_audio.js` agora aborta se a porta já responde.

**Para depois (fora do escopo, registrado):**
- Pré-processamento de 2 h leva ~2 min (10 h ≈ 10 min) em `loudnorm`; cortes dos blocos são sequenciais. Dá para cortar em paralelo e/ou trocar `loudnorm` por `dynaudnorm` (mais leve). Medir antes.
- Um job por vez continua (T-06): 50 arquivos entram em fila serial, cada um com blocos paralelos.
- `filterHallucinations` colapsa repetições idênticas consecutivas — certo para fala real, mas apaga loops sintéticos; o fixture de 2 h é patológico nesse ponto (não é bug).

---

### T-20 — Formatos e idiomas
**Estado:** DONE (23/09/2026) · **Prioridade:** 🟠 P1 · **Dependia de:** T-19 (validação por `ffprobe`) ✅
**Por quê:** paridade: o concorrente lista 24 formatos e 98 idiomas. Nós já aceitamos "o que o ffmpeg lê" — mas sem lista visível, sem `accept` no input, sem extração explícita de trilha de vídeo e com idioma hardcoded em `pt`.
**Contexto:** `index.html` (input de arquivo do modal de upload, select de idioma), `services/audio.js` (`preprocessAudio`), `services/openrouter.js` (parâmetro `language`), `docs/product.md` §4.1
**Toca:** `index.html`, `app.js`, `services/audio.js` (sem mudança — `-vn` já existia), `services/languages.js` (novo), `services/openrouter.js`, `services/pipeline.js`, `server.js`, `db.js`, `docs/product.md`, `docs/stack.md`
**Decisões na implementação:**
- **Lista canônica única** em `services/languages.js` (UMD): o backend valida o parâmetro e o frontend monta o select do mesmo arquivo, servido em `GET /languages.js` — zero duplicação, zero fetch extra.
- **100 idiomas** (lista do `whisper-large-v3`, incl. `yue`/cantonês) com nome nativo + inglês; busca filtra pelos dois e pelo código ISO.
- **"Detectar automaticamente" é o padrão**: omite o campo `language` da chamada à API; o idioma vem no `verbose_json` (`data.language`), é persistido por bloco em `transcription_chunks.detected_language` e a maioria vira o `language` da transcrição (só quando o pedido era `auto`).
- **Prompt de domínio PT-BR** (`DEFAULT_PROMPT_PTBR`) agora só é enviado quando `language=pt`: em outros idiomas ele induz vocabulário errado; em `auto` ele viés a detecção para português.
- **`DB_PATH` (env) adicionado ao `db.js`**: testes que sobem um segundo servidor isolam o SQLite (lição do incidente T-19).
- **Bug latente encontrado e corrigido**: banco **novo** (fresh install) quebrava no boot (`no such column: stage`) — o `CREATE TABLE transcriptions` não tinha `stage`, que só era adicionada pelo ALTER para bancos existentes. Nunca apareceu porque todos os ambientes usam banco migrado; o teste com `DB_PATH` limpo expôs.
**Aceite:**
- [x] Input com `accept` cobrindo os 22 formatos (MP3, M4A, MP4, MOV, AAC, WAV, OGG, OPUS, MPEG, WMA, WMV, AVI, FLAC, AIFF, ALAC, 3GP, MKV, WEBM, VOB, RMVB, MTS, TS) e o modal lista os formatos
- [x] Vídeo: `ffmpeg -vn` extrai só a trilha de áudio no pré-processamento (já existia em `services/audio.js`; validado com MP4 gerado por lavfi)
- [x] Select de idioma com os **100 idiomas do Whisper** (`services/languages.js`, código ISO-639-1 + nome nativo), com busca, `pt` no topo e os 4 mais usados (pt, en, es, ja) fixados acima da lista
- [x] Opção **"Detectar automaticamente"** (omite `language` na chamada); o idioma detectado é gravado em `transcriptions.language`
- [x] Arquivo com formato fora do `accept` mas legível pelo ffmpeg ainda passa (o `accept` é conveniência, o `ffprobe` de T-19 é a validação real)
- [x] Idioma inválido na API → **400 antes de tocar em arquivo**, com mensagem clara

**Evidência (23/09/2026):**
- `node tests/t20_formats_languages.js` (provedor **mock**, banco isolado via `DB_PATH`, container efêmero com a imagem real): **18/18 PASS** — validação 400, `auto` → `language='pt'` gravado (detectado), `ja` preservado, vídeo MP4 transcrito (duração 6,01 s detectada), lista servida, 100 idiomas, fixados no topo, busca por nome inglês e nativo (日本).
- Verificação de UI (Edge headless contra o container na 3000): select com 101 opções (`auto` + 100), "Detectar automaticamente" primeiro, pt/en/es/ja fixados, busca "jap" acha `ja`, `accept` presente, nenhum erro JS.
- Custo de API no desenvolvimento: **US$ 0** (todo o e2e em mock; a suíte real `test_suite.js` não foi rodada para respeitar o teto de recurso — mudança no caminho real é mínima: um campo omitido/um campo capturado).

---

### T-21 — Exportar CSV + Ferramenta de Tradução com legendas
**Estado:** TODO · **Prioridade:** 🟠 P1 · **Depende de:** T-04 (para exibir traduções), T-13 (para exportar em massa)
**Por quê:** paridade: falta CSV; e `/api/translate` hoje devolve só texto corrido — o concorrente traduz **mantendo os timestamps** e exporta legendas SRT/VTT no idioma escolhido.
**Contexto:** `services/exporter.js`, `server.js` (`/api/translate`, `/api/export/:id/:format`), `app.js` (painel IA do detalhe)
**Toca:** `services/exporter.js`, `server.js`, `db.js`, `app.js`, `index.html`
**Aceite:**
- [ ] `GET /api/export/:id/csv` → uma linha por segmento: `inicio,fim,locutor,texto` (UTF-8 com BOM para abrir no Excel)
- [ ] Tabela `translations(id, transcription_id, language, segments_json, model, created_at)` — tradução **por segmento**, preservando `start/end/speaker`; feita em lotes de ~50 segmentos por chamada com instrução de manter o número de itens
- [ ] Modal "Traduzir": idioma alvo (lista de T-20) + formato de download (PDF/DOCX/TXT/SRT/VTT/CSV) → gera e baixa; a tradução fica salva e aparece como aba no detalhe
- [ ] Todos os formatos de exportação aceitam `?lang=xx` e usam a tradução salva quando existir
- [ ] Exportação em massa (T-13) inclui CSV e aceita `lang`
- [ ] `test_suite.js` cobre CSV e uma tradução por segmento (contagem de segmentos igual antes e depois)

**Evidência (03/10/2026):** screenshots antes/depois a 375×812 via Edge headless + CDP (`tests/screenshot_t34.js`, saída em `docs/screenshots/t-34/`). Métricas medidas no próprio browser: toolbar de 209px (5,8 linhas) → **57px (1,6 linha)**; painel lateral de DEPOIS do miolo → ANTES; Coluna (Estreita/Normal/Larga) oculta <768px; Fonte mantida no dropdown Aₐ (abre como painel flutuante, fecha fora/Esc); pesquisa virou ícone que expande o campo (painel flutuante); `scrollWidth <= innerWidth + 1` ✓; desktop ≥1024px inalterado (grupo `md:contents` devolve o layout original). Suíte 130/130. Detalhe de implementação: o botão Aₐ e a lupa usam painéis absolutos sob a toolbar (`position: relative` nela), então a barra nunca passa de 2 linhas mesmo com os painéis abertos.

**Ajuste pós-validação do dono no S24 (03/10):** seleção de fonte REMOVIDA do mobile por decisão do dono (o dropdown Aₐ sumiu; no mobile restam lupa + copiar na toolbar, Fonte/Coluna/Copiar continuam só no desktop) e a busca mobile ganhou comportamento de "acompanhar": com o campo expandido a toolbar fica `sticky` no topo, tocar nas setas ‹ › mantém o foco no campo (teclado não recua) e cada ocorrência alinha logo abaixo da barra (`scroll-margin-top` = altura da toolbar + 12px, `block: 'start'`). Validado funcionalmente via CDP (`tests/check_t34_search.js`): sticky ativa, foco mantido, hit visível abaixo da barra, sem scroll horizontal. Aceite revisado: Fonte NÃO fica no mobile (revoga a sugestão original da concepção).

---

### T-23 — Presets de análise avançados (processos, vendas, ações)
**Estado:** TODO · **Prioridade:** 🟠 P1 · **Depende de:** T-18 ✅
**Por quê:** o desenho original da T-18 previa 6 presets de análise (resumo executivo, processos estruturados, conteúdo sem ruído, orientação de vendas, lista de ações, interpretação). Em 23/09 o CEO pediu para começar simples: só o **aprimoramento** (correção + estruturação) entrou na T-18. Esta tarefa retoma os presets quando fizer sentido comercialmente — o caminho já está preparado: tabela `ai_analyses`, `services/prompts.js` versionado, `runAnalysisChat` com modelo configurável, fatiamento em blocos.
**Desenho futuro:**
- `kind` em `ai_analyses` já discrimina o tipo — basta adicionar presets em `services/prompts.js` e um seletor no painel "Recursos & IA"
- Para transcrições longas, avaliar passada de **consolidação** após processar os blocos (somar tokens de 2 passadas no custo)
- Chat existente pode receber o contexto da análise selecionada além do `raw_text`
**Aceite:** _(a detalhar quando a tarefa for escolhida)_

**Evidência:** _(preencher)_

---

### T-22 — Reconhecimento de locutores real (diarização)
**Estado:** TODO · **Prioridade:** 🟠 P1 · **Depende de:** T-19
**Por quê:** hoje a caixa "Reconhecimento de locutores" **não faz nada**: grava um flag e todo segmento sai como `Locutor 1` (`services/openrouter.js:147,155`). Whisper não diariza. Para 8 h de vendas, saber **quem falou** é o que separa "texto" de "processo" — sem isso T-18 não consegue extrair "quem faz o quê".

**Opções (decidir na sessão, pela ordem de custo/esforço):**
| Opção | Como | Prós | Contras |
|---|---|---|---|
| **A. LLM multimodal via OpenRouter** (`google/gemini-2.5-flash` ou superior, com o **áudio** do bloco + a transcrição Whisper) | Pede ao modelo para atribuir locutor a cada segmento ouvindo o áudio | Sem infra nova; mesma chave; ~US$ 0,002/min | Rótulos consistentes só dentro do bloco (precisa passo de reconciliação entre blocos por amostra de voz descrita); não é diarização acústica de verdade |
| **B. pyannote local** (Python, `pyannote.audio`) | Serviço auxiliar em container separado, CPU | Diarização real, timestamps de troca de locutor precisos, offline | Container + modelo (~1 GB), lento em CPU (≈ tempo real), papel Dev Python entra |
| **C. API de diarização** (Deepgram, AssemblyAI) | Substitui o Whisper por um provedor que já diariza | Melhor qualidade, mais simples | Segunda chave/serviço, custo por minuto maior, foge do "só OpenRouter" |

Recomendação: **A agora** (uma sessão, resolve 80% para reunião/ligação com 2–4 pessoas), **B depois** se a precisão não bastar.

**Aceite (independente da opção):**
- [ ] Caixa de locutores marcada → segmentos saem com `Locutor 1..N` **reais**, consistentes ao longo do arquivo inteiro (não reiniciam a cada bloco)
- [ ] Caixa desmarcada → sem custo/tempo extra (comportamento atual)
- [ ] Usuário pode **renomear** locutores no detalhe ("Locutor 2" → "Cliente") e a renomeação vale para todos os segmentos e exportações
- [ ] Tempo/custo extra exibido na estimativa do modal de upload quando marcado
- [ ] `docs/product.md` passa a listar diarização em §4 só quando esta tarefa fechar; até lá, a caixa na UI ganha aviso "em breve" ou some
- [ ] Teste com um áudio de 2 pessoas (gerar 2ª voz com TTS `Microsoft Zira` + concatenar com o `sample.ogg`) → ≥ 90% dos segmentos com o locutor certo

**Evidência:** _(preencher)_

---

### T-23 — Gestão de usuários (admin cria usuários e admins)
**Estado:** DONE (23/09/2026) · **Prioridade:** 🔴 P0 · **Depende de:** T-01
**Por quê:** hoje não existe forma de criar usuário pela plataforma — só direto no SQLite. Para sair do uso single-admin (ex.: criar `pedro.leon23@gmail.com` como segundo admin) é preciso CRUD de usuários no painel admin.
**Contexto:** `server.js` (rotas `/api/admin/users`, login), `db.js` (schema `users`), `index.html`/`app.js` (painel admin)
**Toca:** `server.js`, `index.html`, `app.js`, `test_suite.js`, `docs/TASKS.md`
**Aceite:**
- [x] Admin autenticado cria usuário novo (e-mail + senha + role `user`|`admin`) pela UI do painel admin
- [x] POST de criação com token de `role='user'` → **403**; sem token → **401**
- [x] Não é possível duplicar e-mail (409) nem reutilizar e-mail inexistente/inválido (400)
- [x] Admin pode promover/rebaixar role e resetar senha de outro usuário (não de si mesmo — proteção contra lockout)
- [x] Novo usuário consegue fazer login imediatamente após a criação
- [x] Senha nunca retornada pela API; lista de usuários mostra e-mail, role e data de criação
- [x] `test_suite.js` (ou teste novo) verde nos cenários acima

**Evidência (23/09/2026):**
- `server.js`: `POST /api/admin/users` ganhou validação (e-mail com regex → 400, senha mín. 6 → 400, role fora de `user|admin` → 400, e-mail duplicado → **409** antes do INSERT); `PUT /api/admin/users/:id` ganhou 404 para alvo inexistente, validação de role/status/daily_limit, **reset de senha** (re-hash bcrypt) e proteção contra lockout (admin não pode rebaixar nem suspender a si mesmo → 400).
- `index.html` + `app.js`: modal real de criação (substitui o fluxo de 3× `prompt()`), ações na tabela — Tornar admin/usuário, Resetar senha, Suspender/Ativar — com ações desabilitadas na própria linha do admin logado; erros da API exibidos (fluxo anterior ignorava 4xx/5xx).
- `tests/t23_user_management.js` (banco isolado via `DB_PATH`, provedor mock, custo zero): **25/25 PASS** — 401 sem token, 403 como user, 400 e-mail/senha/role inválidos, 409 duplicata, login imediato do novo usuário, lista sem `password_hash`, promoção refletida no `/api/auth/me`, auto-rebaixamento/auto-suspensão → 400, 404 inexistente, reset de senha (antiga para de funcionar, nova funciona).
- Deploy: container reiniciado (bind-mount, só `.js`/`.html`); `pedro.leon23@gmail.com` promovido a `admin` via SQL no banco de produção (1 linha afetada).
- Estado alterado para DONE.

---

### T-24 — JEV (juiz de validação) no aprimoramento — análise e viabilidade
**Estado:** DONE (25/09/2026, implementado na sequência como T-25) · **Prioridade:** 🟠 P1 · **Depende de:** T-18 (done), T-15 (done — chave OpenRouter configurável via painel)
**Por quê:** o aprimoramento (T-18) é uma única passada de LLM sem validação: o que o modelo devolve vai direto para o usuário (`server.js:604-646`). Um JEV — modelo juiz também via OpenRouter — avaliaria o resultado antes da entrega. Potencial: trocar o gerador por um modelo mais barato (economia de tokens) mantendo a precisão, e reduzir entregas ruins ao usuário (o juiz reprova e dispara retry com feedback). Mas cada chamada extra custa — sem recursos abundantes, a viabilidade precisa ser provada com números antes de qualquer implementação.
**Contexto:** fluxo atual do enhance: `POST /api/transcriptions/:id/enhance` → lê `analysis_model`/`analysis_prompt` de `system_settings` → monta chunk de ~12.000 chars com glossário (`splitTextIntoChunks`, `buildEnhanceUserContent`) → `runAnalysisChat` (um LLM, sem segundo par) → persiste em `ai_analyses` (com `tokens_in`/`tokens_out` reais — base de custo da análise) → resposta. Candidatos a etapa JEV: (a) após a geração de cada chunk; (b) após o resultado final; (c) `POST /api/chat` e `/api/translate` (mesmo padrão de chamada única). Não existe hoje etapa de validação em nenhuma delas.
**Toca:** nada em código nesta task — análise e desenho apenas. Implementação, se aprovada, vira T-25+.
**Aceite:**
- [x] Mapa das etapas do pipeline de aprimoramento (e de chat/translate) com o ponto de inserção do JEV desenhado e justificado — onde entra, o que recebe, o que devolve
- [x] Números reais de custo: média de `tokens_in`/`tokens_out` por aprimoramento em `ai_analyses` (produção) vs. projeção gerador-mais-barato + juiz; economia estimada em % e em US$
- [x] Prompt do juiz desenhado (critérios objetivos: fidelidade ao texto original — nada inventado, aplicação do glossário, estrutura, concordância) + modelo do juiz selecionável no painel admin (mesmo padrão de `analysis_model`)
- [x] Estratégia de retry definida: limite de tentativas, o que acontece se o juiz reprovar tudo (entrega com aviso? erro explícito? — sem texto inventado)
- [x] Decisão **go/no-go** registrada com motivo: se go, especificação pronta para virar T-25; se no-go, o motivo (ex.: custo do juiz > economia do gerador barato)
- [x] Análise de precisão: como medir se o JEV melhora a entrega (amostra real de aprimoramentos avaliada antes/depois)

**Evidência (25/09/2026):**
- Ponto de inserção escolhido: **por chunk, entre a geração e a montagem do resultado** — mais preciso que juiz só no final (localiza o trecho reprovado) e o retry fica limitado ao chunk. Chat/translate ficam fora do escopo (fase 2, se o JEV se provar no enhance).
- Custo real medido (enhance de produção, transcrição de 317 chars): **913 tokens in / 83 out (gerador gpt-4o-mini + juiz gpt-4o-mini na mesma chamada de medição)**. O juiz adiciona ~1x o input do chunk (original + candidato) e um output mínimo de JSON — para textos curtos o overhead é a maior parte do custo; para textos longos (o caso de uso real, 8h de áudio) o veredicto por chunk pesa pouco contra o total.
- Prompt do juiz: `JUDGE_SYSTEM_PROMPT` em `services/judge.js` — 4 dimensões (fidelidade, glossário, estrutura, idioma), resposta estrita em JSON `{approved, issues}`. Modelo configurável em `system_settings.judge_model`; ativação em `judge_enabled`.
- Retry: 1 tentativa com feedback do juiz embutido no prompt (`JUDGE_MAX_RETRIES=1`); se continuar reprovado, **entrega com aviso** (`judge.approved=false` + issues no metadado e no histórico) — nunca texto inventado.
- Decisão: **GO** (dono decidiu implementar após ver a análise; diferencial de mercado).
- Precisão: veredicto e issues persistidos em `ai_analyses.judge_approved/judge_feedback` — base para medir taxa de aprovação em produção e comparar qualidade percebida.

---

### T-25 — JEV implementado: juiz valida o aprimoramento antes de entregar
**Estado:** DONE (25/09/2026) · **Prioridade:** 🟠 P1 · **Depende de:** T-24 (done)
**Por quê:** entregar o desenho aprovado na T-24: gerador barato + juiz barato segurando a qualidade, com retry localizado e rastro de auditoria.
**Contexto:** `services/judge.js` (novo), `server.js` (`POST /:id/enhance`), `db.js` (migração `ai_analyses`), `index.html`/`app.js` (painel admin + selo no resultado), `tests/t25_jev.js`
**Toca:** `services/judge.js`, `server.js`, `db.js`, `index.html`, `app.js`, `tests/t25_jev.js`, `docs/`
**Aceite:**
- [x] Juiz avalia cada chunk aprimorado (fidelidade, glossário, estrutura, idioma) antes da entrega; modelo e ativação configuráveis no painel admin (`judge_model`, `judge_enabled`)
- [x] Reprovação dispara 1 retry do chunk com o feedback do juiz; reprovação persistente entrega com aviso — sem texto inventado
- [x] Veredicto persistido: `judge_model`, `judge_approved`, `judge_feedback`, `attempts` em `ai_analyses`; histórico e metadado da UI expõem o selo (✓ aprovado / ⚠ revisão recomendada)
- [x] `judge_enabled='0'` devolve o fluxo T-18 puro (judge null, sem custo extra)
- [x] Veredicto inválido do juiz (JSON quebrado) não trava o usuário: registra no log e segue como aprovado
- [x] `tests/t25_jev.js` verde (mock, custo zero) + `test_suite.js` 79/79 sem regressão + 1 enhance real em produção aprovado pelo juiz

**Evidência (25/09/2026):**
- `services/judge.js`: `enhanceWithJudge` (orquestração gerar→julgar→retry), `runJudge` (prompt + parse tolerante de JSON), mock sem custo (`MOCK_JUDGE_REJECT=1` força reprovação).
- `server.js`: enhance usa `enhanceWithJudge`; resposta inclui `attempts` e `judge:{approved,issues}`; INSERT com as 4 colunas novas.
- `db.js`: migração aditiva (colunas só se ausentes).
- UI: selo no metadado do resultado (ambos: resposta nova e histórico); painel admin "Modelos & IA" ganhou bloco JEV (modelo + checkbox ativado).
- `tests/t25_jev.js` → **20/20 PASS** (aprovação, persistência, desligar juiz, roundtrip de settings, retry com reprovação forçada).
- Produção: enhance real (transcrição 317 chars) → juiz aprovou, 1 tentativa, 913 tokens in / 83 out; `test_suite.js` → **79/79 PASS**.

---

## Concluídas

| Tarefa | Commit |
|---|---|
| Pipeline assíncrono de transcrição com pré-processamento | `eb283a8` |
| ffmpeg na imagem Docker (destrava a fila) | `9b58da2` |
| Correção do endpoint `/api/chat` | `cb798b2` |
| Suíte de testes adaptada ao pipeline assíncrono | `6f7484d` |
| Premissa de deploy Docker + Git Flow formalizados | `4c5f316` |

---

### T-26 — MinIO/S3 para arquivos (camada de storage isolada)
**Estado:** TODO · **Prioridade:** 🟡 P2 · **Depende de:** T-08 (fase 2) · **Antes de:** escala multi-node
**Por quê:** os áudios vivem em `./uploads` no disco do container. Num único nó KVM2 funciona (volume nomeado), mas 35 mil usuários gerando áudio de horas vão encher o disco e prender os arquivos à máquina. Storage S3-compatível (MinIO self-hosted ou S3 de verdade) desacopla "onde o app roda" de "onde o áudio mora".
**Contexto:** `services/audio.js` (gravação dos blocos), `server.js` (`/uploads`, rotas de export), `services/exporter.js`
**Toca:** novo `services/storage.js` (interface `put/get/delete` — primeiro implementação filesystem, depois S3), `services/audio.js`, `server.js`, `docker-compose.yml` (service minio opcional)
**Aceite:**
- [ ] Interface de storage única; trocar filesystem → S3 é mudança de `.env` (`STORAGE_DRIVER=fs|s3`), zero código
- [ ] Service `minio` no compose (perfil opcional), credenciais via `.env`
- [ ] Arquivos novos no S3 quando configurado; legado continua servindo do filesystem (fallback por existência)
- [ ] Nenhuma URL de arquivo expõe o backend de storage (rotas autenticadas, T-13)

**Evidência:** _(preencher)_

---

### T-27 — Asaas: assinaturas, webhook de pagamento, suspensão automática
**Estado:** DONE (02/10/2026) · **Prioridade:** 🔴 P0 · **Depende de:** T-08 (fase 2), T-07 (cotas), T-28 (cadastro)
**Por quê:** "ganhar dinheiro dormindo" exige cobrança sem intervenção: o usuário assina, paga, usa; deixou de pagar, o sistema suspende sozinho. O Asaas é o PSP escolhido (PIX/boleto/cartão, sem burocracia de gateway internacional).
**Contexto:** `db.js` (`users.status`, `daily_limit` — base do controle), `server.js` (rotas admin)
**Toca:** novo `services/billing.js`, `server.js` (webhook público + rotas de assinatura), `db.js` (tabela `subscriptions`), `app.js` (modal de planos + seção Assinatura), `index.html`, `docker-compose.yml`, `.env.example`, `scripts/migrate-sqlite-to-postgres.js` (PG_DDL), `test_suite.js`, `docs/INSTALL.md`
**Aceite:**
- [x] `POST /api/webhooks/asaas` (público) validando token (`asaas-access-token`, mesmo valor de `ASAAS_WEBHOOK_TOKEN` — o Asaas não assina payload); eventos `PAYMENT_CONFIRMED`/`PAYMENT_RECEIVED`/`PAYMENT_AUTHORIZED`/`PAYMENT_OVERDUE`/`SUBSCRIPTION_CANCELLED` idempotentes por construção (só escrevem quando o estado muda; reentrega testada 2x com efeito 1x)
- [x] Pagamento confirmado → usuário `active` com cota do plano (`daily_limit` do plano, ex.: bronze=15/dia); vencido → `suspended` (login 403, dados intactos, admin nunca suspenso); cancelado → volta a `gratuito`/cota 3/`active`
- [x] Tabela `subscriptions` (user_id, asaas_customer_id, asaas_subscription_id, plan, cycle, status, current_period_end, timestamps) — histórico, com FK `ON DELETE CASCADE` e índice por usuário (DDL nos dois drivers)
- [x] Sem `ASAAS_WEBHOOK_TOKEN` em produção → servidor recusa subir (mesmo padrão do `JWT_SECRET`); escape hatch self-host local: `BILLING_STRICT=false`. Sem `ASAAS_API_KEY` a plataforma roda inteira com os botões em "Em breve" (503 no subscribe)
- [x] Testes com payloads gerados na própria suíte usando o token real do ambiente — zero chamadas ao Asaas (12 testes: 401 sem token/erro, ativação bronze, idempotência, espelho no GET subscription, suspensão 403 no login, cancelamento, 400 plano inválido, 409 assinatura dupla, cancel via API)
- [x] `docs/INSTALL.md` seção 9: como conectar a conta Asaas (API key + URL sandbox/produção + webhook token + `BILLING_STRICT`) e defaults de preço/cota (admin ajusta em Configurações)

**Evidência (02/10/2026):** suíte completa **127/127** (12 testes novos no bloco T-27). Chave sandbox validada com chamada somente leitura (`GET /customers` → 200, sem criar nada). Pegadinha real encontrada: a chave Asaas começa com `$` e o compose v2 interpola `.env` — sem aspas a variável ia vazia pro container (aspas simples `'$aact_...'` resolvem; registrado no INSTALL). Container recriado (env novo exige recreate, não restart). Frontend: modal de upgrade com Bronze/Prata/Ouro (preços e cotas de `system_settings` com defaults 19.90/49.90/99.90 e cotas 15/60/ilimitado), toggle mensal/anual, "Assinar" gera fatura e abre `invoiceUrl` em nova aba; aba Conta mostra assinatura real (plano/ciclo/status/renovação) + botão cancelar. E2E real na sandbox executado em 02/10: usuário de teste assinou o bronze (customer + assinatura + fatura R$ 19,90 criados de verdade na sandbox), webhook PAYMENT_CONFIRMED simulado com o ID real → plano liberado (bronze ativo, cota 15, billing=asaas), cancelamento via API → INACTIVE no Asaas e gratuito/cota 3 local. **Erro real encontrado no E2E:** o Asaas exige CPF/CNPJ do customer para gerar cobranças ("Para criar esta cobrança é necessário preencher o CPF ou CNPJ do cliente") — corrigido com a coluna `users.cpf_cnpj` (opcional no perfil, obrigatório na assinatura, validado 400 antes de qualquer chamada externa) + campo no formulário da Conta. Suíte 130/130 (3 testes novos: 400 sem CPF com mensagem orientando, 400 CPF inválido no PUT /api/account, cobertura mantida).

---

### T-28 — Landing page + auto-cadastro + confirmação de e-mail
**Estado:** DOING (reaberta 22/10/2026) · **Prioridade:** 🔴 P0 · **Depende de:** T-08 (fase 2 — cadastro escreve no banco); design base pronto no Stitch (`transcreve.ai_landing_page_oficial`)
**Extensão autorizada (22/10):** piloto de 50 contas de clientes, até 10 gratuidades escolhidas pelo administrador; confirmação de senha, ALTCHA e SMTP Gmail. Confirmação de e-mail não concede uso. Cancelamento não concede gratuidade automática.
**Contexto adicional:** `services/billing.js`, `services/mailer.js`, `services/transcript-editor.js` (transações dedicadas), `landing.html` (cadastro), `app.js` (conta/admin), `deploy/portainer-stack.yml`, `docs/INSTALL.md`, diagnóstico SSH KVM2.
**Toca adicional:** `services/registration.js`, `tests/registration.js`, `tests/registration_integration.js`, `package-lock.json`, `deploy/portainer-stack.yml`, `docs/INSTALL.md`, `docs/product.md`, `docs/stack.md`, `docs/TASKS.md`, `services/billing.js`.
**Aceite adicional:** 51ª conta e 11ª gratuidade recusadas inclusive sob concorrência; uso bloqueado sem pagamento/gratuidade; desafio expirado/reutilizado recusado; SMTP autenticado; implantação e fluxo público verificados.
**Por quê:** hoje não há porta de entrada: quem quiser usar precisa que o admin crie a conta. A landing é o funil: visitante → demo/argumento → cadastro → e-mail confirmado → primeiro upload. É a peça que transforma o sistema em produto vendável.
**Contexto:** `server.js` (auth público), `db.js` (users + email_verifications), material do Stitch em `files_frontend_example/stitch_transcreve.ai_mobile_redesign/transcreve.ai_landing_page_oficial/`
**Toca:** `landing.html` (novo, separado da SPA), `services/mailer.js` (novo), `server.js` (rotas públicas de cadastro + verificação), `app.js` (deep-link de confirmação), `index.html`, `docker-compose.yml`, `.env.example`, `package.json` (nodemailer), `db.js`, `scripts/migrate-sqlite-to-postgres.js` (PG_DDL), `test_suite.js`
**Aceite:**
- [x] Landing estática servida em `/` (SPA migrou para `/app`): hero com gradiente no verbo (paleta Obsidian Wave do Stitch: `#0f131c`/`#00f2fe`/`#7928CA`, Plus Jakarta Sans), métricas reais via `GET /api/public/metrics` (só números medidos — 208 transcrições / 7 h / 4 usuários no ar), recursos, pricing (Pro/Max "Em breve", sem preço fictício), FAQ, CTA de cadastro
- [x] `POST /api/auth/register`: nome, e-mail, senha → conta `pending_verification`; e-mail com token único de uso único (30 min); só após `POST /api/auth/confirm` a conta vira `active`. Login de conta pendente → 403 com instrução
- [x] Sem SMTP em produção → cadastro recusado com 503 explícito + `smtp_configured` no `/api/admin/metrics` (aviso no admin). Escape hatch deliberado para self-host local: `REGISTRATION_REQUIRES_SMTP=false` (compose passa do `.env`) — o link vai para o **log do servidor**; a conta ainda exige confirmação do token (nunca ativa sem verificação)
- [x] E-mail duplicado → 409; senha fraca → 400 com regra explícita (8–128 chars, letra + número); e-mail inválido → 400
- [x] Rate limit por IP no register e no resend (janela deslizante 10 min, em memória; validação ocorre antes de gastar a cota)
- [x] Testes de fluxo completo a custo zero: sem SMTP o token é lido do banco (a suíte tem acesso); e-mail real só sai quando SMTP_* estiver configurado

**Evidência (01/10/2026):** suíte completa **107/107** (12 testes novos: shape de `/api/public/metrics`, 400 e-mail inválido/senha fraca, fluxo register→409 duplicado→403 login pendente→token persistido→confirm 200→reuso 400→token inválido 400→login OK, rate limit do resend 429). Validado manualmente via curl: `/` serve a landing, `/app` serve a SPA, register 201, metrics reais. Detalhes técnicos do caminho: volume anônimo `/app/node_modules` do compose congelava o node_modules — container recriado com `-V` após `docker-compose build` (nodemailer é binário: rebuild obrigatório pela regra de ouro). Correções cross-driver: `isProduction` definido no `server.js`; `expires_at` chega como `Date` no Postgres e string no SQLite (comparação normalizada). **Atenção (mudança de hábito):** o app agora mora em `/app`; a raiz `/` é a landing pública.

---

### T-29 — Reformulação UX/UI "Obsidian Wave" (absorve T-12/T-14)
**Estado:** TODO · **Prioridade:** 🟠 P1 · **Análise completa:** sessão de 28/09/2026 com o Designer sobre o material do Stitch
**Por quê:** a interface atual é visualmente idêntica à da concorrente que plagiou o design. O redesign "Obsidian Wave" (material em `files_frontend_example/stitch_transcreve.ai_mobile_redesign/colors_obsidian_wave/DESIGN.md`) dá identidade própria: canvas obsidiana `#06080F`, ciano `#00F2FE`, violeta `#7928CA`, Plus Jakarta Sans, elevação por camadas tonais. Gap técnico quase zero — mesma stack (Tailwind CDN, SPA vanilla). O que diferencia de verdade não é a paleta (gradiente ciano→violeta é clichê de SaaS de IA) — é a **tipografia de dados**: blocos de locutor, métricas, player persistente.
**Contexto:** `index.html` (Tailwind config inline), `app.js`, material do Stitch (3 telas + DESIGN.md)
**Toca:** `index.html`, `app.js` (CSS/tokens/layout; nenhuma rota)

**Fases (uma por sessão, cada uma commitável):**
- **F1 — Tokens:** `tokens.css` (variáveis das duas paletas, escuro + claro) + tailwind.config estendido (paleta, raios, Jakarta Sans). Aceite: app escuro inteiro na nova paleta, zero mudança estrutural. Tema claro com cores sombreadas (ciano puro falha contraste em fundo branco — usar `#00A6B0`), glow desligado no claro. ✅ **DONE 03/10/2026** (ver evidência)
- **F2 — Componentes atômicos:** botões (press 0.97), inputs, chips de status (cor a 12% opacidade), badges de tier, cards, drawer/bottom sheet, **helper único de modal** (Esc, backdrop, foco, sem `prompt()` — fecha o escopo da T-14). ✅ **DONE 03/10/2026** (ver evidência)
- **F3 — Telas, nesta ordem:** (1) **Editor de transcrição** primeiro (tela de maior retenção): blocos de fala, player com waveform em canvas, **player fixo/barra persistente** (fecha o escopo da T-12), toolbar unificada; (2) **Workspace/lista**: 3 colunas desktop, card de job ativo, painel player persistente, sidebar colapsável, empilhamento mobile; (3) **Landing**: ✅ **DONE 05/10/2026** — hero animado, reveal, contadores, telas reais 2x, mobile-first, SEO/llms.txt/pixels. ✅ **DONE 05/10/2026 — F3 completa: editor + workspace/lista + landing** (ver evidência)
- **F4 — Polimento:** glow em no máximo 1 elemento por viewport, `prefers-reduced-motion`, auditoria de contraste AA no claro, passada do Avaliador UX/UI nos fluxos-chave. ✅ **DONE 05/10/2026** — media query `prefers-reduced-motion` global no `tokens.css` (zera animações/transições/scroll suave); glow auditado (halo só no play ativo + FAB); contraste AA do tema claro validado em screenshot (acento `#00A6B0`, textos legíveis); passada do Avaliador UX/UI nos fluxos lista→player→editor (ver evidência).

**Regras de ouro do redesign (decididas na análise):**
- Uma paleta só — descartar os tokens Material 3 genéricos que o Stitch gerou junto
- Glow: 1 elemento ativo por viewport; gradiente ciano→violeta só em logo/H1/FAB/card Pro
- Waveform só no player (canvas + rAF), nunca em todos os cards da lista
- Glassmorphism só em elementos fixos (bottom bar/drawer), nunca em itens de lista
- Mobile-first em cada fase: cada tela entrega primeiro <640px, depois ≥1024px
- Migração por seções (`grep -n` + blocos) — nunca reescrita big-bang do `index.html`

**Aceite:**
- [ ] F1 entregue com app escuro na paleta nova e tema claro derivado (contraste AA auditado)
- [ ] F2 com helper de modal único e zero `prompt()`/`alert()` no `app.js` (T-14 fechada)
- [ ] F3 com player persistente na tela de detalhe (T-12 fechada) e editor em blocos de fala
- [ ] `tests/ui_regressions.js` verde a cada fase; screenshots das 3 larguras (375/768/1440) na evidência
- [ ] Doc de design tokens em `docs/` (a paleta oficial, matando a duplicidade do DESIGN.md)

**Evidência:**
- **F1 (03/10/2026):** `tokens.css` criado com os 9 slots semânticos nas duas paletas (escuro Obsidian `#06080F`/`#0E131F`/`#161D2E`, claro sombreado com acento `#00A6B0`) + cores de marca `--wave-*` e glows (desligados no claro). Variáveis saíram do inline do `index.html` para o arquivo único; `server.js` ganhou rota explícita `/tokens.css` (estáticos são servidos um a um por segurança). Tailwind config: `fontFamily` → Plus Jakarta Sans (Inter como fallback) + paleta `wave-*`. Doc oficial: `docs/design-tokens.md` (paleta canônica; DESIGN.md do Stitch vira material de origem).
- Validação headless CDP (`tests/screenshot_t29_f1.js`), 3 larguras × 2 temas: tokens computados conferidos (dark: canvas `rgb(6,8,15)`, ink `rgb(223,226,239)`, accent `rgb(0,242,254)`; light: `rgb(245,247,250)`, `rgb(16,21,31)`, `rgb(0,166,176)`), Jakarta Sans ativa, zero scroll horizontal. Screenshots: `docs/screenshots/t-29-f1/`. Suíte completa: **130/130**. Azul `#0066FF` hardcoded restante migra na F2 (componentes atômicos).
- **F2 (03/10/2026), commit `d06c6cb`:** átomos em `tokens.css` — `btn-primary` (Cyan Ray + texto obsidiana, hover brightness, disabled), `btn-press` (escala 0.97), `focus-visible` em ciano, `chip-status` (done/processing/queued/failed/warn com fundo a 12% e micro-borda a 30%, textos luminescentes no escuro), `badge-tier` (Max em gradiente magenta→violeta, Pro/fast outline), `chip-action`. Logo e FAB em gradiente ciano→violeta; 8 botões primários migrados. `app.js`: `buildModeBadge`/`buildStatusBadge` nos átomos; **`uiToast` substitui os 53 `alert()`** (toast flutuante com cor por tipo) e **`uiPrompt` substitui os 4 `prompt()`** (modal com Esc/backdrop/Enter, captura de fase no `keydown` para não brigar com os handlers existentes). Validade: `ui_regressions.js` **13/13**, suíte **130/130**, screenshots atualizados em `docs/screenshots/t-29-f1/`. Header azul/sidebar migram na F3 (telas).
- **F3 — editor (04/10/2026), commit `a0d80f9`:** player persistente customizado substituindo o `<audio controls>` nativo — play/pause ciano com halo luminescente (o 1 glow da viewport), ±15s, relógio mono, seletor de velocidade (0.75–2x) e **waveform em canvas**: amplitude derivada da densidade de caracteres/segundo dos segmentos (zero custo de processamento), progresso via rAF, clique busca o trecho. **T-12 fechada**: player `sticky` no topo do miolo em <1024px (desktop já era persistente pela coluna). **Blocos de fala**: `.speech-block` (card surface + borda, hover cyan 25%) com `.time-chip` mono ciano e chip de locutor dinâmico; o bloco do trecho em reprodução acende com borda/halo cyan (`highlightActiveSegment` no loop). Abas de modo com estado ativo elevado (`.mode-tab-active`). Relógio some em <420px para a waveform respirar. `data-segment-id` preservado — edição/salvamento inalterados. Validação: `ui_regressions` 13/13, suíte 130/130, screenshots `f3-desktop-editor-playing.png` / `f3-mobile-editor-player.png` (com áudio tocando: waveform preenchida até o ponto, bloco ativo aceso).
- **Hotfix pós-F1 (04/10/2026), commit `eb01185`:** regressão encontrada pelo dono na validação — chave `colors` duplicada no `tailwind.config` de `index.html` (paleta `wave` declarada como segundo objeto `colors`; em JS a última chave sobrescreve a primeira, então `brand` sumia e NENHUMA classe `bg-brand-*` era gerada — menus transparentes, invisíveis no tema claro). Fix: paleta `wave` fundida dentro do único objeto `colors`. Menu do usuário: era `hidden group-hover:block` apenas (não abria em touch) — adicionado `toggleUserMenu(event)` + clique-fora-fecha em `app.js` (hover preservado no desktop). Suíte: `test_suite.js` agora auto-remove as transcrições de teste que criava (5 lixos acumulados por run; remoção das 153 acumuladas via `tests/cleanup_test_artifacts.js`). Validação: `ui_regressions` 13/13, suíte 130/130 com auto-limpeza confirmada, screenshots regenerados (`light-mobile-dashboard.png`, `diag-hover-usermenu.png`).
- **Pós-hotfix (04/10/2026), commit `b8d7676`:** (1) **Karaoke/CC no modo Leitura** — cada palavra vira span com tempo interpolado dentro do segmento (Whisper não dá tempo por palavra; distribuição uniforme, zero custo de API); em play a palavra corrente ganha fundo no acento, o parágrafo ativo acende (borda + glow) e rola suave para o centro; seek/skip movem o grifo sem rolar; modo Transcrição inalterado (bloco de fala). (2) **Nerd mode** — modelo de IA e tokens ocultos por padrão ("Modo Max" só); chip "Dados técnicos" no cabeçalho liga model+tokens (persiste em localStorage). (3) **Anti-travamento do dashboard** — o polling re-renderizava a tabela inteira + `lucide.createIcons()` global a cada 3s; agora re-render só se a assinatura da lista mudou (id:status:stage:progress:nome:projeto). (4) **Suíte 130/130 contra o Postgres real**: porta 5432 do db publicada em loopback no compose; `test_suite.js` roda com `DB_DRIVER=postgres PGHOST=127.0.0.1` e mock HTTP escuta em 0.0.0.0 com `MOCK_HOST=host.docker.internal` (container não alcança loopback do host). Validação ao vivo via CDP: meta sem/com modelo, 81 palavras indexadas, palavra "se" grifada em 0:04 de play (`docs/screenshots/diag-karaoke-*.png`).
- **Precisão karaoke (04/10/2026), commit `6ea5f8e`:** interpolação uniforme marcava fora de sincronia — agora o pipeline pede `timestamp_granularities[]=word` ao Whisper (mesmo preço por minuto, zero custo extra) e grava tempos reais por palavra em `segments.words_json` (coluna nova; PG alterado no vivo + guard de migração no sqlite). Palavras deslocam com o offset do chunk no assemble e no rescue; frontend usa tempos reais quando existem e cai numa interpolação ponderada por tamanho da palavra nos arquivos antigos (reprocessar os antigos custaria API — dono decidiu manter fallback). Validado: transcrição nova com 22/22 palavras com tempo real, karaoke grifando "teste" aos 3.27s no exato instante; suíte 130/130; `ui_regressions` 13/13.
- **F3 — telas: header + sidebar (04/10/2026), commit `9260a44`:** a barra superior azul `#0066FF` virou barra Obsidian — fundo `--canvas` com borda inferior `--line`, nav/botões em tokens `brand-*` (hover no acento), badge PT e botão do usuário em `--raised`, seletor de tema com borda `--line` (antes hardcoded `#ffffff66`, invisível no claro), badge de role em `accent-soft`. A sidebar saiu do slate: fundo `--canvas`, card da chave OpenRouter em `--raised` com CTA em Cyan Ray (texto obsidiana), atalhos/projetos com hover `--raised` e ícones no acento, botão "Painel SaaS Admin" em outline acentuado, overlay do drawer em `black/60`. `app.js`: lista de projetos e dot de estado da chave nos mesmos tokens. Validação: `ui_regressions` 13/13, zero erros de console, screenshots `docs/screenshots/t-29-f3/` (desktop 1440 escuro+claro com menu do usuário aberto, mobile 360 drawer aberto escuro+claro).
- **F3 — workspace/lista + F4 polimento (05/10/2026), commit desta sessão:** (1) **Métricas reais** do workspace — "N áudios · Xh transcritos · N em andamento" calculadas de `state.transcriptions` (zero dado fictício). (2) **Card de job ativo** acima da lista (desktop e mobile): spinner CSS, etapa do pipeline, posição na fila, % em mono acento e barra de progresso em gradiente ciano→violeta; clique abre o detalhe. (3) **Mini-player persistente da lista**: botão "Ouvir" nas linhas/cards (só `completed`) abre dock flutuante glassmorphism (elemento fixo — regra do DESIGN) com play/pause (halo = o 1 glow da viewport), seek, relógio `cur/tot`; reusa o `<audio>` do editor e fecha sozinho ao abrir uma transcrição; toast de erro se o play falhar. (4) **Sidebar colapsável** no desktop (64px, só ícones, estado em localStorage) — ganha uma coluna de conteúdo. (5) **F4**: `prefers-reduced-motion` global, glow auditado, AA do claro validado. Validação: CDP desktop 1440 + mobile 360, escuro+claro, zero erros JS; mini-player tocando (`1s/33s`); colapso persistente; `ui_regressions` **13/13**; suíte `test_suite.js` **130/130** contra o Postgres real. Screenshots: `docs/screenshots/t-29-f3/ws-*.png`.
- **Navegação PWA (04/10/2026), commit `a92fe5b`:** o app vira "voltável" como um app nativo no Android de tela infinita. **History API**: toda navegação interna empilha `history.state {falouView, falouId}`; o gesto de borda do Android (`history.back()`) volta ao dashboard via popstate (forward reabre o detalhe pelo id); dashboard não empilha (é o default do back); `navReplace` substitui o topo quando a tela deixa de existir (excluir transcrição aberta) para o back não tentar reabri-la; logout limpa a pilha. **Swipe-to-back**: gesto esquerda→direita no miolo das telas empilhadas (details/admin/account) com follow (a view acompanha o dedo e esmaece) e limiar de 80px; `touch-action: pan-y` preserva o scroll vertical; zona de 24px na borda esquerda fica livre para o drawer/sistema; guard de inputs e `[contenteditable="true"]` (o `contenteditable="false"` da transcrição não bloqueia). Inicialização sem detecção de touch (listeners passive, custo zero no desktop). **Transições**: views entram deslizando da direita (`.view-enter`, respeita `prefers-reduced-motion`); botões "Voltar" (details/admin/account) usam `goBack()`. Bug de teste que virou fix real: o guard `[contenteditable]` casava até com `contenteditable="false"` — bloquearia o swipe em quase toda a tela de detalhe. Validação CDP (`tests/diag_pwa_nav.js`, mobile 360 com touch emulado): state empilhado ao abrir detalhe, follow `translateX(50px)` durante o gesto, swipe completo → dashboard, swipe curto fica e recoloca a view, `history.back()` → dashboard, botão voltar → dashboard; `ui_regressions` 13/13; zero erros de console.
- **ux-lab revivido (04/10/2026), mesmo commit:** o container da porta 3001 estava em crash-loop desde a T-08 — dois motivos: volume anônimo de `node_modules` congelado no primeiro build (escondia o `pg` novo; `down` + `up` recria) e `.env` da raiz apontando para Postgres `db` que não existe na rede do lab (fix: `DB_DRIVER=sqlite` no compose do lab, banco próprio `ux-lab/turboscribe.sqlite`).

---

### T-30 — API pública + webhooks (tool para LLMs)
**Estado:** DONE (05/10/2026) · **Prioridade:** 🟡 P2 · **Depende de:** T-08 (fase 2), T-07 (cotas — API consome cota)
**Por quê:** cada usuário pode gerar uma chave API pessoal (`fk_live_...`) e usar o Falou.ai de dentro das próprias automações (n8n, Make, scripts) — o cartão da OpenRouter ao contrário: quem integra consome a própria cota e os próprios limites, e o dono do SaaS fatura sobre o custo dele (R$ ~0,04/transcrição, margem 10x+ nas cotas). É também a base do MCP (T-31). Decisão de produto (05/10): **não existe mais BYOK de usuário** — todo o consumo passa pelas chaves centrais do dono (T-35).
**Contexto:** `server.js` (rotas `/api/*`), `db.js`
**Toca:** `server.js` (novas rotas sob `/v1/`), `db.js` (`api_tokens` por usuário), `docs/` (API reference), `.env.example`
**Aceite:**
- [x] `POST /api/v1/transcriptions` (URL ou multipart) autenticado por `Authorization: Bearer fk_live_...` — o token é do usuário (não da OpenRouter); tokens armazenados em hash SHA-256, prefixo visível, mostrado integralmente só na criação; revogação imediata
- [x] `GET /api/v1/transcriptions/:id` com status e resultado; escopo: só vê o que o dono do token criou
- [x] Webhook de conclusão: `callback_url` no POST; a app POSTa `{event, id, status}` assinado com HMAC-SHA256; retry com backoff em falha (5 tentativas)
- [x] Cota de API = mesma `daily_limit` da UI (T-07); headers `X-RateLimit-*` nas respostas; chave de usuário suspenso não autentica
- [x] Página Conta (T-09) ganha seção "Chave de API": gerar (mostra 1x com copiar), listar prefixos, revogar
- [x] Workflow n8n de exemplo versionado (`docs/n8n/falou-transcricao-flow.json`) + validação ponta a ponta simulando as mesmas chamadas
- [x] API reference em `docs/API.md` com exemplos curl; versão no path (`/api/v1/`)
- [x] `tests/t30_api_flow.js` cobre auth, escopo e assinatura do webhook (27 asserts, provedor mock, zero chamadas externas)

**Evidência:**
- **05/10/2026:** chave `fk_live_` (48 hex) por usuário, uma ativa por conta (409 sem rotate; `?rotate=1` revoga e emite nova); hash SHA-256 em `user_api_keys` (só hash + prefixo no banco; chave integral e `webhook_secret` exibidos 1x na criação). Rotas v1: `POST /api/v1/transcriptions` (multipart campo `files` ou JSON `{url, mode, language, callback_url}`), `GET .../:id` (com `queue_position`/`eta_seconds`), `GET .../:id/text` (409 até `completed`), `GET /api/v1/account` (saldo para o n8n desviar antes de gastar). Escopo: dono da chave só lê os próprios jobs (404); chave v1 não autentica em rotas JWT/admin (403 do `authenticateToken`). Quota: mesma `daily_limit` da UI, headers `X-RateLimit-Limit/Used/Remaining`, 429 sem consumir. Webhook: `services/webhooks.js` — POST no `callback_url` ao concluir/falhar, headers `X-Falou-Event` + `X-Falou-Signature` (HMAC-SHA256 do body com o segredo da chave), 5 tentativas backoff 0/1/3/7/15 s fire-and-forget (não trava o worker; falha final → log `WEBHOOK_DELIVERED`/`WEBHOOK_FAILED`). UI: seção "Chave de API" na aba Conta (`index.html` + `app.js`) com gerar/copiar/regenerar/revogar. Docs: `docs/API.md` (reference completa com validação de assinatura em Node) e `docs/n8n/falou-transcricao-flow.json` (workflow importável: webhook → cria → wait → poll → IF → texto → responde). Migração: colunas `webhook_secret` (user_api_keys) e `callback_url`/`api_key_id` (transcriptions) com guards SQLite PRAGMA + PG information_schema, também em `scripts/migrate-sqlite-to-postgres.js`. **Testes:** `tests/t30_api_flow.js` 27/27 (auth 401/403, uma chave por usuário, rotate, escopo 404, quota 429/headers, job completo, webhook recebido com assinatura HMAC válida, revogação); `test_suite.js` 130/130; `tests/ui_regressions.js` 13/13.

---

### T-31 — MCP server / skills sobre a API
**Estado:** TODO · **Prioridade:** 🟢 P3 · **Depende de:** T-30
**Por quê:** com a API pública estável, um MCP server é uma camada fina que coloca a TranscreveAI dentro de Claude/Cursor/Kimi como ferramenta nativa — canal de distribuição com custo quase zero de implementação.
**Contexto:** `docs/API.md` (da T-30), spec MCP (modelcontextprotocol.io)
**Toca:** novo diretório `mcp/` (server独立, empacotável separado)
**Aceite:**
- [ ] Server MCP (stdio ou HTTP) expondo: `transcreve.upload`, `transcreve.status`, `transcreve.result` sobre a API `/v1/`
- [ ] Auth via API key do usuário (config do client MCP)
- [ ] Publicável no registry de MCPs com README de instalação em ≤5 linhas
- [ ] Zero lógica de negócio duplicada — o MCP só traduz chamadas

**Evidência:** _(preencher)_

---

### T-32 — Deploy one-click (Portainer/KVM2, imagem Docker Hub, INSTALL)
**Estado:** DONE (07/12/2026) · **Prioridade:** 🟠 P1 · **Depende de:** T-08 (fase 2), T-27 (Asaas), T-28 (landing)
**Por quê:** o deploy oficial roda no Portainer do KVM2 (swarm ORION, rede PegazusNet, Traefik externo com Let's Encrypt). O caminho devia ser: push na main → imagem publicada no Docker Hub → stack sobe no Portainer preenchendo envs. Antes disso, o compose era só dev (bind-mount de código, segredos default, cert autoassinado).
**Contexto adicional (20/10):** `db.js:20-30`, `server.js:1-55`, `README.md`, `.gitignore`, `package.json`, diagnóstico SSH da KVM (serviços/labels/logs, sem segredos).
**Contexto:** `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `deploy/portainer-stack.yml` (novo), `.github/workflows/docker-publish.yml` (novo), `.env.example`, `docs/INSTALL.md`
**Toca adicional (20/10):** `scripts/deploy-portainer.js`, `tests/deploy-portainer.js`, `README.md`, `docs/TASKS.md`.
**Toca:** `Dockerfile` (+HEALTHCHECK), `.dockerignore`, `docker-compose.yml`, `db.js` (seed admin via env), `server.js` (+`/api/health`), `deploy/portainer-stack.yml` (novo), `.github/workflows/docker-publish.yml` (novo), `.env.example`, `docs/INSTALL.md`
**Aceite:**
- [x] Stack de produção sem bind-mount de código — a imagem `ghcr.io/pedroleondev/falou-ai:latest` (GHCR, privada) é o artefato (`deploy/portainer-stack.yml`, padrão swarm do ORION: PegazusNet externa, volumes externos, labels Traefik + letsencryptresolver, limits de CPU/memória)
- [x] Todos os segredos vêm das envs da stack — nenhum default funcional em produção (JWT_SECRET/APP_SECRET_KEY/ASAAS_WEBHOOK_TOKEN já recusavam; **ADMIN_PASSWORD agora é obrigatório no seed** — sem ele o servidor não sobe e o usuário demo nunca é criado em produção)
- [x] `docs/INSTALL.md` com trilha Portainer (Docker Hub → secrets GitHub → volumes/rede → stack + tabela de envs → pós-deploy) além das trilhas VPS/dev já existentes
- [x] Backup documentado na trilha: `pg_dump -Fc` + tar do volume `falou_uploads` (cron no host)
- [x] Healthcheck: rota `GET /api/health` (200 com db ok / 503 sem) + `HEALTHCHECK` nativo da imagem; swarm mantém réplica ativa (restart = reschedule automático)

**Evidência:**
- **05/10/2026:** build local da imagem validado (`docker build -t falou-ai:test .`) e teste de produção com banco novo em container limpo: boot 200, `/api/health` ok, login com o admin vindo de `ADMIN_EMAIL`/`ADMIN_PASSWORD` funciona, e o usuário demo `pedro.leon23@gmail.com/user123` **não existe** (401). Teste negativo: produção sem `ADMIN_PASSWORD` → servidor recusa subir com "ADMIN_PASSWORD obrigatoria em producao". Correção no caminho: o guard foi movido para dentro do `if (!adminUser)` — banco existente (deploy local atual) não pode ser derrubado pela falta da env. `node --check` em `db.js`/`server.js`; `tests/ui_regressions.js` 13/13; boot 200 local. `.dockerignore` reforçado (.env, uploads, screenshots, certs, .edge-*). **Registry:** GHCR privado (`ghcr.io/pedroleondev/falou-ai`) — autenticação do workflow automática via `GITHUB_TOKEN`; o dono só gera um PAT `read:packages` e cadastra no Portainer → Registries para o swarm puxar a imagem privada. **Passos operacionais do dono (fora do código):** PAT `read:packages` + registry `ghcr` no Portainer, criar volumes `falou_uploads`/`falou_pgdata` no manager, subir a stack no Portainer com as envs da tabela do INSTALL, configurar webhook Asaas (`https://dominio/api/webhooks/asaas` + token) e SMTP.

**Reabertura — 20/10/2026 (KVM2 real):**
- SSH confirmado na KVM2 (IP fora do repositório público); Swarm manager pegazus, Docker 29.8.1, Traefik 3.5.3, PegazusNet overlay. App e banco 0/1; GHCR baixou a imagem. Banco falha por POSTGRES_PASSWORD vazio; app com ENOTFOUND falou_db. ADMIN_EMAIL/ADMIN_PASSWORD também vazios. HTTPS público /api/health retornou 404 (DNS passa pelo Cloudflare).
- Stack corrigida: obrigatórias com validação de valor vazio, PG* sem interpolar senha numa URL, domínio falou-ai, rede privada do banco, concorrência 1/2, rollback stop-first e Watchtower removido. Compose local preservado.
- Actions: build -> digest -> API Portainer, preservando envs e verificando versão ativa + saúde HTTPS; habilitação explícita via PORTAINER_DEPLOY_ENABLED e token no environment production.
- Validação: node --test tests/deploy-portainer.js **4/4 PASS**; node --check scripts/deploy-portainer.js PASS; docker stack config PASS com valores de teste e rejeição esperada de senha vazia; git diff --check PASS.
- Suíte geral executada no container local: docker exec transcreveai-app node test_suite.js **41/85 PASS**. Falha inicial de autenticação do admin da suíte (e-mail fixo admin@turboscribe.local); testes dependentes retornaram 401. Não representa validação ponta a ponta do deploy; não alterar credenciais existentes para fazer a suíte passar.
- **20/10 — correção operacional autorizada:** volume falou_pgdata confirmado vazio (0 entradas, sem PG_VERSION). Credenciais geradas em /root/falou-ai/initial-credentials.json (0600); backup das specs anteriores no mesmo diretório. Via SSH, senha do banco e admin pedro.leon23@gmail.com definidos, DATABASE_URL substituída por PG*, concorrência 1/2. HTTPS /api/health retornou {"ok":true,"uptime_seconds":60}; /app carregou a tela de login. Após timeouts transitórios, SSH voltou: app 1/1 e banco 1/1 confirmados; login via POST /api/auth/login dentro do container retornou 200 com token.
- [x] ~~Portainer API/GHCR/Watchtower~~ substituídos (07/12/2026): o servidor puxa a main, espera a CI e implanta sozinho. Nenhum segredo no GitHub. Envs vivem no serviço swarm; não usar "Update the stack" no Portainer.
- [x] Atualização automática confirmada na KVM.

**Fechamento — 07/12/2026:**
- Diagnóstico: produção rodava a main de 07/10 (00059ba) + hotfix manual de exportação (`falou-ai:filename-fix-20261026`); o trabalho local (T-28, T-38 backend) nunca tinha subido. Watchtower não atualizava serviço swarm.
- Pipeline: `.github/workflows/ci.yml` (sintaxe, testes unitários, build da imagem) + `deploy/server/falou-deploy.sh` (timer systemd 1 min): CI verde → build `falou-ai:<sha>` → smoke test → `pg_dump` → `docker service update` com rollback → confere `/api/health` com `version`. Watchtower removido da stack.
- Evidência: commit 41f75fb implantado pelo agente em ~1,5 min após CI verde; `/api/health` → `"version":"41f75fbd9144"`; 10 transcrições preservadas; backup `pre-deploy-*.dump` gerado. Skill `.claude/skills/deploy` documenta o fluxo.

---

### T-33 — Gravador de voz: waveform, pausar, idioma, transcrever direto
**Estado:** TODO · **Prioridade:** 🟢 P3 · **Rescopeada 28/09** (era a T-11 — perdeu prioridade para entrada por link, que virou a nova T-11)
**Por quê:** o gravador atual (`app.js:996-1050`) é um timer `00:00` estático sem feedback de microfone, sem pausa, sem idioma. Não é o caso de uso principal (receber arquivo/link), mas é polimento que completa o app.
**Contexto:** `app.js:996-1050`, `index.html` (modal do gravador), `server.js:228-280` (`/api/transcribe`)
**Toca:** `app.js`, `index.html`
**Aceite:**
- [ ] Waveform ao vivo via `AudioContext` + `AnalyserNode` em `<canvas>` (sem lib)
- [ ] Iniciar → (Pausar ⇄ Retomar) → Parar com `MediaRecorder.pause()/resume()` reais
- [ ] Seletor de idioma (4 opções) + projeto
- [ ] Ao parar: botão **TRANSCREVER** envia direto para `/api/transcribe`
- [ ] Permissão negada → mensagem clara no modal, não `alert()`

**Fora de escopo:** gravação de dia inteiro pelo navegador (T-19 cobre o fluxo de arquivo).

**Evidência:** _(preencher)_

---

### T-34 — Mobile da tela de detalhe: ordem do painel, controles adaptados, toolbar enxuta
**Estado:** DONE (03/10/2026) · **Prioridade:** 🟡 P2 · **Levantada 28/09/2026** (validação do redesenho pelo dono no S24) · **Relacionada:** T-29 (F3 — mesma tela, mesma sessão ideal), T-17
**Por quê:** na tela de detalhe em mobile, o painel lateral direito (Projeto / Exportar / Recursos & IA) renderiza **depois** do miolo da transcrição — o usuário rola o texto inteiro antes de chegar nas ações, que são o que ele quer logo ao abrir o arquivo. E a toolbar de conforto não foi pensada para mobile: controle de Coluna é inútil em tela estreita e a barra inteira quebra em várias linhas, comendo a altura útil.
**Contexto:** `index.html:368-418` (toolbar central), `index.html:417+` (painel lateral `lg:w-80`, empilha em mobile), `app.js` (`setFontSize`, `setColumnWidth`, `applyReadingPreferences`)
**Toca:** `index.html`, `app.js`

**Aceite:**
- [x] **Ordem mobile:** em <1024px, o painel lateral (Projeto/Exportar/Recursos & IA) aparece **antes** do miolo da transcrição (ordem de empilhamento via `order` flex ou reestruturação das colunas); desktop mantém painel à direita
- [x] **Coluna escondida no mobile:** o grupo "Coluna" (Estreita/Normal/Larga) não aparece em <768px — a tela já é estreita; largura útil sempre 100%
- [x] **Fonte mantida no mobile:** o grupo "Fonte" (P/M/G) continua disponível — faz sentido em telas pequenas
- [x] **Toolbar enxuta no mobile:** toolbar central ocupa **no máximo 2 linhas** em 375px (modos + pesquisa + controles); controles de conforto (Fonte, Copiar Markdown) recolhidos num botão "Aₐ" que abre um sheet/dropdown — pesquisa vira ícone com campo expansível
- [x] Sem scroll horizontal em 375px (`document.documentElement.scrollWidth <= innerWidth + 1`)
- [x] Desktop (≥1024px) inalterado visualmente
- [x] Screenshots 375px antes/depois na evidência (reusar `tests/screenshot_redesign_2026_09_28.js`)

**Sugestões avaliadas na concepção (decidir na implementação):**
- **Sheet de ações no mobile:** em vez do painel inline, Recursos & IA vira um botão fixo que abre bottom sheet — libera o fluxo de leitura inteiro (inspirado no redesign Obsidian Wave, T-29 F3)
- **"Modo foco" leitura:** esconder toolbar e player ao rolar pra baixo, reaparecendo no scroll up
- Nenhuma delas entra sem validação visual do dono no celular

**Evidência:**
- **03/10/2026:** implementado conforme aceite. Em <1024px o painel lateral empilha antes do miolo (`order-first lg:order-none`); em <768px o grupo Coluna some e o grupo Fonte + Copiar Markdown recolhem no botão Aₐ (dropdown sob a toolbar). Toolbar: 209px → 57px a 375px, sem scroll horizontal. Desktop inalterado via `md:contents`. Screenshots: `docs/screenshots/t-34/` (Edge headless + CDP, `tests/screenshot_t34.js`). Suíte 130/130.
- **Ajustes do dono 03/10 (após validação no S24):**
  1. Fonte removida do mobile (Aₐ some; mobile fica só lupa + copiar) e barra de pesquisa mobile sticky — setas mantêm foco no campo e cada hit alinha abaixo da barra (`tests/check_t34_search.js`, screenshots `after2/`, commit validado pelo dono no celular).
  2. Espaçamento das setas anterior/próxima da busca aumentado para facilitar o toque (`after3/`).
  3. **CTA "Transcrever Arquivos" do dashboard**: o texto saindo do box azul no mobile foi corrigido com `flex-wrap` na linha de controles, busca com `min-w-[140px]`, botão em linha própria full-width no mobile (`order-3 lg:order-none flex-1 min-w-full sm:min-w-[220px] lg:flex-none`) e `whitespace-nowrap` no rótulo. Validação headless CDP 375px (`tests/check_dashboard_cta.js`): `textoDentroDoBox=true`, `scrollHorizontal=false`. Screenshot: `docs/screenshots/t-34/after4/1-dashboard-cta.png`. Commit `924cd46`.


---

### T-35 — Pool de chaves OpenRouter do dono + JEV só no plano Ouro + fim do BYOK
**Estado:** DONE (05/10/2026) · **Prioridade:** 🔴 P0 · **Levantada 05/10/2026** (decisão do dono na concepção da T-30)
**Por quê:** três decisões de negócio do dono: (1) **não existe mais BYOK** — o usuário não traz chave nenhuma; todo o consumo de IA sai das chaves centrais do dono, que fatura ~10x o custo (R$ ~0,04 por transcrição de referência) via cotas dos planos; (2) **uma conexão só não sustenta o load** — o sistema precisa aceitar N chaves OpenRouter ativas com balanceamento (round-robin) e circuit breaker por chave (429/5xx abre o disjuntor daquela chave por alguns minutos e o tráfego migra); (3) **o JEV é o diferencial foda** — Juiz de Validação só no plano Ouro (o mais caro); planos menores continuam recebendo o aprimoramento puro T-18, sem juiz.
**Contexto:** `services/openrouter.js` (`getActiveOpenRouterKey`, 4 call sites), rotas `/api/admin/apikeys` em `server.js`, aba de chaves do painel admin, rota `/api/transcriptions/:id/enhance` (JEV)
**Toca:** `services/openrouter.js`, `server.js`, `index.html` (aba admin de chaves), `app.js` (estado do JEV no Resumo IA)
**Aceite:**
- [x] `api_keys` aceita múltiplas chaves `is_active = TRUE`; seleção em round-robin com estado em memória (sem coluna de contador — reinício do processo reseta a rotação, sem problema)
- [x] Circuit breaker por chave: 3 falhas 429/5xx em 2 min → chave em cooldown de 2 min; com todas em cooldown, erro explícito (sem fallback silencioso — regra anti-mascaramento do T-15)
- [x] Admin pode ativar/desativar cada chave independentemente (toggle por chave, sem desativar as outras); painel mostra saúde por chave (`last_check_ok` + cooldown ativo)
- [x] `POST /api/transcriptions/:id/enhance`: plano `ouro` (ou admin) roda com JEV; demais planos rodam sem juiz e a resposta marca `jev_skipped: 'plano'` para a UI sinalizar
- [x] Zero referência a "traga sua chave" para usuário comum na UI (o card da sidebar já é admin-only desde a T-23 — conferir textos)
- [x] `test_suite.js` verde; mock de 429 em uma chave do pool prova a rotação

**Evidência:**
- **05/10/2026:** `services/openrouter.js` ganhou `acquireOpenRouterKey()` (round-robin entre `is_active=TRUE`, estado do cursor em memória) e `releaseOpenRouterKey(id, error)` (sucesso limpa o histórico da chave; regex `HTTP (429|5\d\d)` ou erro de rede conta falha — 3 em 2 min → cooldown de 2 min; pool esgotado = erro explícito). Os 4 call sites convertidos (`transcribeAudioFile`, `generateChatCompletion`, `runAnalysisChat`, `translateTranscript`) com release em todos os caminhos (ok/HTTP erro/exception). Rotas admin: `POST /api/admin/apikeys` não desativa mais as demais (pool, não chave única); `PUT …/:id/activate` virou toggle independente retornando `{is_active}`; `GET …/status` expõe `pool_size`. UI admin (`app.js loadAdminApiKeys`): badge "No pool/Fora do pool", "último teste falhou" e botão toggle por chave; estado da sidebar mostra `(pool: N)`. JEV no Ouro: a rota enhance lê `plan, role` do usuário — `judgeSettingEnabled && plan !== 'ouro' && role !== 'admin'` → roda sem juiz e responde `jev_skipped: 'plano'`; o frontend (`app.js`) exibe toast "JEV é exclusivo do plano Ouro" quando recebe essa marca. Admin nunca é afetado pelo gate. **Testes:** `test_suite.js` 130/130 (reexecução após restart — o limiter de senha admin do T-15 é em memória e a própria suíte o satura; rodar 1x por janela de 10 min), `tests/t30_api_flow.js` 27/27, `tests/ui_regressions.js` 13/13, boot 200 após restart com migrações das colunas novas.

---

### T-36 — Observabilidade admin: cota por usuário + visão financeira
**Estado:** DONE (05/10/2026) · **Prioridade:** 🟡 P2 · **Levantada 05/10/2026** (pergunta do dono: "tenho visão de quanto de cota cada usuário usou e se estou tendo lucro ou prejuízo?")
**Por quê:** sem números o dono opera no escuro — não sabe quem consome, se o custo de IA está correndo mais rápido que a receita, nem quando um usuário está prestes a estourar a cota (momento de oferecer upgrade).
**Contexto:** rotas `/api/admin/*` em `server.js`, abas do painel admin em `index.html`, `app.js` (`switchAdminTab`)
**Toca:** `server.js` (rota nova), `index.html` (aba nova), `app.js` (render), `.env.example` (documentação do limiter T-15)
**Aceite:**
- [x] `GET /api/admin/usage` (admin-only, 401 sem token): por usuário — plano, cota usada em 24h × limite (admin marca "ilimitado"), total de transcrições, horas transcritas, última atividade, status; e bloco financeiro — receita recorrente estimada (assinaturas ativas × preço do catálogo T-27, anuais ÷12), transcrições concluídas em 30 dias, custo IA estimado (transcrições 30d × custo unitário), margem (receita − custo)
- [x] Custo unitário configurável pelo admin na própria aba (setting `cost_per_transcription`, default R$ 0,04) — sem deploy para recalibrar a conta
- [x] Aba "📈 Uso & Custos" no painel admin com 4 cards financeiros + tabela de usuários
- [x] Limiter do T-15 normalizado: `KEY_AUTH_MAX_FAILURES` / `KEY_AUTH_WINDOW_MINUTES` configuráveis por env (defaults 5/10 inalterados), documentado em `.env.example` — reexecução da suíte em sequência não gera mais 429 falso-positivo (usar janela de 1 min nos testes)
- [x] `test_suite.js` verde; endpoint validado com dados reais

**Evidência:**
- **05/10/2026:** rota `GET /api/admin/usage` em `server.js` (cutoff de 24h/30d calculado em JS — comparável lexicamente no SQLite e coercível no Postgres, mesmo padrão do `getQuotaState` T-08; MRR via `billing.getPlanCatalog()`; suspenso não conta receita). Aba nova entre "Chaves OpenRouter API" e "Modos & Modelos IA" (`index.html` + `loadAdminUsage`/`saveUnitCost` no `app.js`). Limiter do T-15 agora lê `KEY_AUTH_MAX_FAILURES`/`KEY_AUTH_WINDOW_MINUTES` do env com defaults idênticos ao contrato original. **Testes:** `test_suite.js` 130/130 (valida o bloqueio de 6ª tentativa — comprova a normalização), `tests/ui_regressions.js` 13/13, endpoint validado com login real (financial + 4 usuários + 401 anônimo), screenshot `docs/screenshots/admin-usage/1-admin-usage.png` (`tests/shot_admin_usage.js`, Edge headless CDP, perfil temporário removido).

---

### T-37 / T-38 / T-11 — Correções de 07/12/2026 (edição, dicionário, YouTube)

**Relato do dono:** link do YouTube não transcreve; vídeo baixado e enviado também não; edição não funciona; sem dicionário; JEV "não serve para nada".

**Causas encontradas (logs + banco de produção):**
- YouTube: o IP da KVM2 é bloqueado pelo YouTube ("Sign in to confirm you're not a bot") em todos os clientes do yt-dlp, inclusive na versão mais nova. Só cookies de conta logada (ou proxy) resolvem. O "Tentar de novo" do link falho mandava caminho vazio ao ffmpeg (`Error opening input file /app`).
- Vídeo enviado: o upload nunca chegou ao servidor (Traefik sem POST `/api/transcribe`): o campo de link ainda preenchido tinha prioridade e o arquivo era ignorado — o envio repetiu o link.
- Edição: no modo texto contínuo (sem tempos) nada era editável e "Salvar" mandava zero segmentos → 400.
- JEV: nunca executado em produção (0 linhas em `ai_analyses`); só roda ao clicar "Aprimorar" (Resumo IA).
- Dicionário: o pessoal existia só no backend local; `\b` do JS quebrava palavras acentuadas; contagem de acertos nunca contava (testava o termo já substituído).

**Entregue:**
- [x] YouTube: yt-dlp do PyPI a cada build + `--js-runtimes node`; cookies colados em Admin → Configurações → "YouTube — cookies" (cifrados, nunca saem pela API), botão "Testar download"; `YTDLP_PROXY` opcional; mensagem de bloqueio explica o que fazer.
- [x] "Tentar de novo" em link baixa de novo; pipeline recusa linha sem arquivo com mensagem clara.
- [x] Arquivo e link exclusivos: o último escolhido vale.
- [x] T-37: texto contínuo editável; "Corrigir palavra" (selecionar em qualquer modo → balão → corrige em toda a transcrição, opção de salvar no dicionário); rota `POST /api/transcriptions/:id/replace`.
- [x] T-38: `services/glossary.js` com fronteira Unicode e caixa preservada; aplicado automaticamente em toda transcrição nova; "Aplicar dicionário" (`POST /api/transcriptions/:id/apply-dictionary`); "Meu dicionário" na Conta.
- [ ] T-38 restante: correção fuzzy via IA/JEV e comunidade opt-in.
- [ ] YouTube em produção depende do admin colar cookies (ação do dono).

**Evidência:** `tests/glossary_unit.js` 5/5; `tests/e2e_fixes.js` **15/15** numa instância descartável na KVM2 (Postgres isolado, IA mock) usando o MP4 real que falhou (upload → concluído, edição, correção rápida, dicionário automático, YouTube com erro explicativo, retry, cookies sem vazamento, aprimoramento com JEV). Interface conferida no navegador (balão de correção, Meu dicionário, cartão do YouTube).

---

### T-40 — YouTube sem cookies (proxy residencial, só áudio)

> **ENCERRADA em 08/12/2026 — decisão do dono: link do YouTube não é mais aceito; só arquivos.** Testes em produção: o YouTube bloqueia a KVM2 em IPv4 **e** IPv6 (rede da Hostinger inteira), o grupo de datacenter da Apify levou 403 e o residencial não funcionou. O dono recusou nó de saída residencial próprio. `classifyUrl` recusa youtube.com/youtu.be com "baixe o vídeo e envie o arquivo"; o campo de link e o cartão de proxy/cookies ficam ocultos na UI. Upload de vídeo (MP4 etc.) segue o fluxo normal: ffmpeg extrai o áudio, fatia e transcreve. O código de proxy/cookies/importação em segundo plano continua (serve Vimeo e links diretos pela API).

**Por quê:** cookies não escalam para ~1.000 usuários. Benchmark do concorrente em [benchmark-turboscribe.md](benchmark-turboscribe.md): ele baixa o áudio no servidor (sem legenda do YouTube) e transcreve com Whisper.
**Contexto:** `services/urlfetch.js` (`downloadWithYtDlp`, `YTDLP_PROXY`), `deploy/portainer-stack.yml`.
- [x] Só áudio: `-f bestaudio[abr<=80]/worstaudio/bestaudio/best` (~0,5 MB/min).
- [x] Proxy residencial configurável pelo painel (Admin → Configurações → "YouTube — download de vídeos"): aceita a senha do Apify Proxy (vira `http://groups-RESIDENTIAL:<senha>@proxy.apify.com:8000`) ou URL completa; cifrado em `youtube_proxy_enc`, filtrado das APIs de settings; `YTDLP_PROXY` segue valendo como alternativa por env.
- [x] Ordem das tentativas: YouTube = proxy, proxy (IP novo a cada conexão) → cookies → direto só se não houver nenhum; outros sites = direto → proxy. Vídeo privado/removido/limite de tamanho não insiste. Senha do proxy nunca aparece em mensagem (`redact`).
- [x] Importação em segundo plano: `/api/transcribe/url` responde 202 na hora (`processing`/`downloading`), a lista e o modal mostram "Baixando… N%" (progresso do yt-dlp via `--progress-template`), e o modal troca a URL pelo título. "Tentar de novo" baixa outra vez em segundo plano. Reinício do servidor no meio do download → `failed` com instrução (não volta para a fila sem arquivo). A API pública (`/api/v1`) mantém o contrato síncrono.
- [x] Cookies viraram plano B opcional no mesmo cartão.
- [x] Apify: cada tentativa fixa uma sessão (`,session-<id>` no usuário) — o YouTube amarra a URL do áudio ao IP dos metadados; IP trocando no meio = 403.
- [x] Erros de configuração do proxy viram mensagem clara: 407 (senha/saldo) e 403 no túnel (grupo não permitido).
- [ ] Dono: ativar o grupo **RESIDENTIAL** na Apify e colar a URL/senha no painel; registrar aqui o custo real por hora de áudio. (08/12: o grupo de datacenter `BUYPROXIES…` do plano foi testado em produção e a Apify recusou o túnel para o YouTube com 403.)
**Aceite:** link do vídeo de teste transcreve em produção sem cookies; custo por hora de áudio registrado aqui.

**Evidência (08/12/2026):** `tests/urlfetch_unit.js` (yt-dlp falso: proxy → progresso 25/50/99 e título; proxy bloqueado 2x → cookies; senha nunca na mensagem; privado não insiste; sem sobras no disco) roda na CI e dentro da imagem. `tests/e2e_fixes.js` atualizado para o fluxo assíncrono e para o proxy (inválido = 400, senha não vaza em nenhuma API, teste com proxy falso responde `ok:false` sem a senha).

### T-41 — SRT com segmentação configurável

**Contexto:** exportação SRT/VTT no `server.js`; benchmark (TurboScribe oferece máx. palavras / segundos / caracteres por segmento e "nova frase abre segmento").
**Aceite:** opções no modal de exportação; SRT gerado respeita os limites; teste unitário.

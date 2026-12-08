#!/usr/bin/env bash
# =============================================================================
# Falou.ai — agente de deploy contínuo (roda NO servidor, via systemd timer).
#
# Fluxo: git push na main -> GitHub Actions (CI) -> este agente percebe o commit
# novo -> espera a CI ficar verde -> build da imagem aqui mesmo -> smoke test ->
# backup do Postgres -> docker service update (rollback automático se a saúde
# falhar) -> confere /api/health com a versão nova.
#
# Sem segredo no GitHub: o repositório é público e o servidor só LÊ (git fetch
# + API pública de check-runs). Credenciais de produção ficam no próprio swarm.
#
# Uso manual:  falou-deploy            (verifica e implanta se houver novidade)
#              falou-deploy --force    (reimplanta a main atual mesmo sem mudança)
#              falou-deploy --status   (mostra versão em produção e último log)
# =============================================================================
set -Eeuo pipefail

REPO_URL="${FALOU_REPO_URL:-https://github.com/pedroleondev/transcreve.ai.git}"
GH_API_REPO="${FALOU_GH_REPO:-pedroleondev/transcreve.ai}"
BRANCH="${FALOU_BRANCH:-main}"
BASE="${FALOU_DEPLOY_DIR:-/opt/falou-deploy}"
SRC="$BASE/src"
STATE="$BASE/state"
SERVICE="${FALOU_SERVICE:-falou-ai_falou_app}"
DB_SERVICE="${FALOU_DB_SERVICE:-falou-ai_falou_db}"
IMAGE="${FALOU_IMAGE_NAME:-falou-ai}"
PUBLIC_URL="${FALOU_PUBLIC_URL:-https://falou-ai.pegazus.tech}"
BACKUP_DIR="${FALOU_BACKUP_DIR:-/root/falou-ai/backups}"
LOG="${FALOU_DEPLOY_LOG:-/var/log/falou-deploy.log}"
CI_WAIT_MAX_MIN="${FALOU_CI_WAIT_MAX_MIN:-30}"

mkdir -p "$STATE" "$BACKUP_DIR"
log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }

if [[ "${1:-}" == "--status" ]]; then
  echo "Em producao: $(docker service inspect "$SERVICE" --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}')"
  echo "Ultimo deploy: $(cat "$STATE/deployed_sha" 2>/dev/null || echo nenhum)"
  echo "Saude: $(curl -fsS -m 10 "$PUBLIC_URL/api/health" || echo FALHOU)"
  tail -n 15 "$LOG" 2>/dev/null || true
  exit 0
fi

# Um deploy por vez.
exec 9>"$STATE/lock"
flock -n 9 || { echo "Outro deploy em andamento."; exit 0; }

if [[ ! -d "$SRC/.git" ]]; then
  log "Clonando $REPO_URL"
  git clone --quiet "$REPO_URL" "$SRC"
fi
git -C "$SRC" fetch --quiet origin "$BRANCH"
NEW_SHA="$(git -C "$SRC" rev-parse "origin/$BRANCH")"
SHORT="${NEW_SHA:0:12}"
CUR_SHA="$(cat "$STATE/deployed_sha" 2>/dev/null || true)"

if [[ "${1:-}" != "--force" ]]; then
  [[ "$NEW_SHA" == "$CUR_SHA" ]] && exit 0
  if grep -qx "$NEW_SHA" "$STATE/failed_shas" 2>/dev/null; then exit 0; fi
fi

# --- 1. CI verde? (API pública, sem token; só chamada quando há commit novo)
ci_state() {
  curl -fsS -m 20 -H 'Accept: application/vnd.github+json' \
    "https://api.github.com/repos/$GH_API_REPO/commits/$NEW_SHA/check-runs" \
  | python3 -c '
import json,sys
runs=json.load(sys.stdin).get("check_runs",[])
if not runs: print("none"); sys.exit()
if any(r["status"]!="completed" for r in runs): print("pending"); sys.exit()
bad=[r["name"] for r in runs if r["conclusion"] not in ("success","skipped","neutral")]
print("failure:"+",".join(bad) if bad else "success")'
}
START_WAIT="$(cat "$STATE/wait_$SHORT" 2>/dev/null || date +%s)"
echo "$START_WAIT" > "$STATE/wait_$SHORT"
CI="$(ci_state || echo error)"
case "$CI" in
  success) ;;
  failure:*)
    log "$SHORT: CI falhou (${CI#failure:}). Deploy bloqueado."
    echo "$NEW_SHA" >> "$STATE/failed_shas"; exit 1 ;;
  *) # pending | none | error: espera a CI no próximo ciclo, até o limite
    if [[ "${1:-}" != "--force" ]] && (( $(date +%s) - START_WAIT < CI_WAIT_MAX_MIN * 60 )); then exit 0; fi
    log "$SHORT: CI sem resultado verde ($CI); seguindo — o smoke test local decide." ;;
esac
rm -f "$STATE/wait_$SHORT"

log "=== Deploy $SHORT (antes: ${CUR_SHA:0:12}) — $(git -C "$SRC" log -1 --format=%s "$NEW_SHA")"

# --- 2. Build da imagem a partir do commit exato
BUILD_DIR="$BASE/build"
rm -rf "$BUILD_DIR"; mkdir -p "$BUILD_DIR"
git -C "$SRC" archive "$NEW_SHA" | tar -x -C "$BUILD_DIR"
if ! docker build --pull --quiet --build-arg GIT_SHA="$SHORT" -t "$IMAGE:$SHORT" "$BUILD_DIR" >>"$LOG" 2>&1; then
  log "$SHORT: build falhou. Produção intacta."
  echo "$NEW_SHA" >> "$STATE/failed_shas"; exit 1
fi

# --- 3. Smoke test da imagem (sem tocar produção)
if ! docker run --rm --entrypoint sh "$IMAGE:$SHORT" -c \
    'node --check server.js && for f in services/*.js; do node --check "$f" || exit 1; done && node --test tests/glossary_unit.js >/dev/null && yt-dlp --version >/dev/null && ffmpeg -version >/dev/null' >>"$LOG" 2>&1; then
  log "$SHORT: smoke test falhou. Produção intacta."
  echo "$NEW_SHA" >> "$STATE/failed_shas"; exit 1
fi

# --- 4. Backup do banco antes de trocar a versão (mantém os 14 últimos)
DB_CID="$(docker ps -q -f "name=${DB_SERVICE}" | head -1)"
if [[ -n "$DB_CID" ]]; then
  BK="$BACKUP_DIR/pre-deploy-$(date +%Y%m%d-%H%M%S)-$SHORT.dump"
  if docker exec "$DB_CID" sh -c 'pg_dump -U "$POSTGRES_USER" -Fc "$POSTGRES_DB"' > "$BK" 2>>"$LOG"; then
    chmod 600 "$BK"; log "$SHORT: backup $(du -h "$BK" | cut -f1) em $BK"
  else
    log "$SHORT: backup FALHOU — deploy cancelado por segurança."; rm -f "$BK"; exit 1
  fi
  ls -1t "$BACKUP_DIR"/pre-deploy-*.dump 2>/dev/null | tail -n +15 | xargs -r rm -f
fi

# --- 5. Troca de versão com rollback automático pelo healthcheck da imagem
PREV_IMAGE="$(docker service inspect "$SERVICE" --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}')"
if ! docker service update --quiet --detach=false \
      --image "$IMAGE:$SHORT" \
      --update-order stop-first --update-failure-action rollback --update-monitor 60s \
      --rollback-order stop-first \
      "$SERVICE" >>"$LOG" 2>&1; then
  log "$SHORT: swarm não estabilizou; rollback para $PREV_IMAGE."
  docker service update --quiet --detach=false --image "$PREV_IMAGE" "$SERVICE" >>"$LOG" 2>&1 || true
  echo "$NEW_SHA" >> "$STATE/failed_shas"; exit 1
fi

# --- 6. Verificação pública: a versão no ar tem de ser a nova
OK=""
for _ in $(seq 1 18); do
  BODY="$(curl -fsS -m 10 "$PUBLIC_URL/api/health" 2>/dev/null || true)"
  if echo "$BODY" | grep -q "\"version\":\"$SHORT\""; then OK=1; break; fi
  sleep 10
done
if [[ -z "$OK" ]]; then
  log "$SHORT: /api/health não confirmou a versão nova (último: ${BODY:-sem resposta}). Rollback para $PREV_IMAGE."
  docker service update --quiet --detach=false --image "$PREV_IMAGE" "$SERVICE" >>"$LOG" 2>&1 || true
  echo "$NEW_SHA" >> "$STATE/failed_shas"; exit 1
fi

echo "$NEW_SHA" > "$STATE/deployed_sha"
docker tag "$IMAGE:$SHORT" "$IMAGE:current"
# Guarda as 5 imagens mais recentes para rollback manual rápido.
docker images "$IMAGE" --format '{{.Tag}} {{.CreatedAt}}' | grep -v -E '^(current|<none>) ' | sort -k2 -r | tail -n +6 | awk '{print $1}' \
  | xargs -r -I{} docker rmi "$IMAGE:{}" >/dev/null 2>&1 || true
log "$SHORT: NO AR e saudável. $BODY"

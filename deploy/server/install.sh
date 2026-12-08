#!/usr/bin/env bash
# Instala/atualiza o agente de deploy no servidor (idempotente).
# Rodar no manager: bash deploy/server/install.sh
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
install -m 0755 "$DIR/falou-deploy.sh" /usr/local/bin/falou-deploy
install -m 0644 "$DIR/falou-deploy.service" /etc/systemd/system/falou-deploy.service
install -m 0644 "$DIR/falou-deploy.timer" /etc/systemd/system/falou-deploy.timer
systemctl daemon-reload
systemctl enable --now falou-deploy.timer
echo "Agente instalado. Status: falou-deploy --status | Log: /var/log/falou-deploy.log"

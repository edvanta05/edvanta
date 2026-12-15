#!/usr/bin/env bash
# Carga credenciales en el secreto edvanta/api/produccion de AWS Secrets Manager
# sin que aparezcan en pantalla, en el historial de la terminal ni en un chat.
# La API (EC2) toma los valores nuevos sola, en menos de 2 minutos.
#
# Uso, desde la raíz del repo y en una terminal propia:
#   AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh               # pide todas las vacías
#   AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh MP_ACCESS_TOKEN MP_WEBHOOK_SECRET
# Enter sin escribir nada deja ese valor como está.
set -euo pipefail

SECRETO=edvanta/api/produccion
export AWS_REGION=${AWS_REGION:-us-east-1}

actual=$(aws secretsmanager get-secret-value --secret-id "$SECRETO" --query SecretString --output text)

claves=()
if [ $# -gt 0 ]; then
  claves=("$@")
else
  while IFS= read -r k; do claves+=("$k"); done < <(jq -r 'to_entries[] | select(.value == "") | .key' <<<"$actual")
fi

nuevo=$actual
cambios=0
for k in "${claves[@]}"; do
  printf '%s (Enter = sin cambio): ' "$k" >&2
  IFS= read -rs valor
  echo >&2
  [ -z "$valor" ] && continue
  nuevo=$(VALOR="$valor" jq --arg k "$k" '.[$k] = env.VALOR' <<<"$nuevo")
  cambios=$((cambios + 1))
done
unset valor

if [ "$cambios" -eq 0 ]; then
  echo "Sin cambios."
  exit 0
fi

aws secretsmanager put-secret-value --secret-id "$SECRETO" --secret-string file:///dev/stdin \
  --query VersionId --output text <<<"$nuevo" >/dev/null
echo "Listo: $cambios valor(es) guardados en $SECRETO. La API los toma en menos de 2 minutos."

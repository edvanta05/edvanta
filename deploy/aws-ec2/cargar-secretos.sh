#!/usr/bin/env bash
# Carga credenciales en el secreto edvanta/api/produccion de AWS Secrets Manager
# sin que aparezcan en pantalla, en el historial de la terminal ni en un chat.
# La API (EC2) toma los valores nuevos sola, en menos de 2 minutos.
#
# Uso, desde la raíz del repo y en una terminal propia:
#   AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh               # pide todas las vacías
#   AWS_PROFILE=pharmarket bash deploy/aws-ec2/cargar-secretos.sh MP_ACCESS_TOKEN MP_WEBHOOK_SECRET
# Enter sin escribir nada deja ese valor como está.
#
# Como lo que se pega no se ve, el script revisa la forma de las claves
# conocidas y, si cambian las de PayPal, le pregunta a PayPal si las acepta
# antes de guardar (16-dic: se guardó dos veces algo que no era el Client ID).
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

# Forma de las claves conocidas: atrapa un valor pegado del lugar equivocado.
# El Client ID de PayPal es público (va en el navegador): se puede mostrar
# cómo empieza. De los secretos solo se dice el largo.
revisar() {
  local k=$1 v=$2
  case $k in
    PAYPAL_CLIENT_ID)
      # Suele empezar con «A»; quien decide es PayPal (más abajo), aquí solo el largo.
      [[ $v =~ ^[A-Za-z0-9_-]{40,}$ ]] ||
        echo "no es un Client ID de PayPal: lo pegado empieza con «${v:0:4}…» y tiene ${#v} caracteres. El de la app (pestaña Live) tiene unos 80 y suele empezar con «A»." ;;
    PAYPAL_CLIENT_SECRET)
      [[ $v =~ ^[A-Za-z0-9_-]{40,}$ ]] ||
        echo "no es un Secret de PayPal: tiene ${#v} caracteres (son unos 80, letras, números, - y _)." ;;
    PAYPAL_WEBHOOK_ID)
      [[ $v =~ ^[A-Z0-9]{10,30}$ ]] ||
        echo "no es un Webhook ID: tiene ${#v} caracteres (son unos 17, mayúsculas y números)." ;;
    PAYPAL_ENV)
      [[ $v == live || $v == sandbox ]] || echo "debe ser live o sandbox." ;;
    MP_ACCESS_TOKEN)
      [[ $v == APP_USR-* ]] || echo "no es un Access Token de Mercado Pago (empieza con APP_USR-)." ;;
  esac
}

nuevo=$actual
cambios=0
tocoPayPal=0
for k in "${claves[@]}"; do
  while :; do
    printf '%s (Enter = sin cambio): ' "$k" >&2
    IFS= read -rs valor
    echo >&2
    # Sin espacios ni saltos de línea en los bordes (se cuelan al copiar).
    valor="${valor#"${valor%%[![:space:]]*}"}"
    valor="${valor%"${valor##*[![:space:]]}"}"
    [ -z "$valor" ] && break
    problema=$(revisar "$k" "$valor")
    if [ -n "$problema" ]; then
      echo "  ✗ $k $problema Pegalo de nuevo, o Enter para dejarlo como está." >&2
      continue
    fi
    nuevo=$(VALOR="$valor" jq --arg k "$k" '.[$k] = env.VALOR' <<<"$nuevo")
    cambios=$((cambios + 1))
    case $k in PAYPAL_*) tocoPayPal=1 ;; esac
    break
  done
done
unset valor

# Si cambió algo de PayPal y están el Client ID y el Secret, PayPal tiene
# que aceptarlos antes de guardar: con los dos cargados la API ofrece PayPal
# en el sitio, y con unos que no sirven cada pago fallaría.
if [ "$tocoPayPal" -eq 1 ]; then
  pp_id=$(jq -r '.PAYPAL_CLIENT_ID // ""' <<<"$nuevo")
  pp_sec=$(jq -r '.PAYPAL_CLIENT_SECRET // ""' <<<"$nuevo")
  if [ -n "$pp_id" ] && [ -n "$pp_sec" ]; then
    pp_base=https://api-m.sandbox.paypal.com
    [ "$(jq -r '.PAYPAL_ENV // ""' <<<"$nuevo")" = live ] && pp_base=https://api-m.paypal.com
    # Las credenciales van por la entrada de curl, no en la línea de comandos.
    pp_token=$(printf 'user = "%s:%s"\n' "$pp_id" "$pp_sec" |
      curl -s -K - -X POST "$pp_base/v1/oauth2/token" -d grant_type=client_credentials |
      jq -r '.access_token // empty' 2>/dev/null || true)
    unset pp_sec
    if [ -z "$pp_token" ]; then
      echo "✗ PayPal ($pp_base) no acepta ese Client ID con ese Secret. No se guardó nada." >&2
      echo "  Revisá que los dos sean de la MISMA app y del ambiente de PAYPAL_ENV (Live o Sandbox)." >&2
      exit 1
    fi
    echo "✓ PayPal acepta el Client ID y el Secret ($pp_base)." >&2
    pp_wh=$(jq -r '.PAYPAL_WEBHOOK_ID // ""' <<<"$nuevo")
    if [ -n "$pp_wh" ]; then
      pp_url=$(printf 'header = "Authorization: Bearer %s"\n' "$pp_token" |
        curl -s -K - "$pp_base/v1/notifications/webhooks/$pp_wh" | jq -r '.url // empty' 2>/dev/null || true)
      if [ -n "$pp_url" ]; then
        echo "✓ Webhook encontrado en esa app: $pp_url" >&2
      else
        echo "⚠ PayPal no encuentra el Webhook ID en esa app. Se guarda igual; revisalo en Live Webhooks." >&2
      fi
    fi
    unset pp_token
  fi
fi

if [ "$cambios" -eq 0 ]; then
  echo "Sin cambios."
  exit 0
fi

aws secretsmanager put-secret-value --secret-id "$SECRETO" --secret-string file:///dev/stdin \
  --query VersionId --output text <<<"$nuevo" >/dev/null
echo "Listo: $cambios valor(es) guardados en $SECRETO. La API los toma en menos de 2 minutos."

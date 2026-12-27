#!/usr/bin/env bash
# Mantiene al día la API de edvanta en EC2. Lo corre edvanta-actualizar.timer
# cada 2 minutos (como root):
#   1. Trae main de GitHub (repo público, sin credenciales).
#   2. Lee el secreto edvanta/api/produccion de AWS Secrets Manager con el rol
#      de la instancia y, si cambió, reescribe /opt/edvanta/api.env (modo 600).
#   3. Si cambió el código de la API, la vuelve a construir; si solo cambió el
#      secreto, reinicia la API para que tome los valores nuevos.
# Registro: journalctl -u edvanta-actualizar
set -euo pipefail

BASE=/opt/edvanta
REPO=$BASE/repo
ESTADO=$BASE/estado
SECRETO=${EDVANTA_SECRETO:-edvanta/api/produccion}
COMPOSE=(docker compose -f "$BASE/deploy/docker-compose.yml")
export AWS_REGION=us-east-1 AWS_DEFAULT_REGION=us-east-1
mkdir -p "$ESTADO"

# 1. Código
cd "$REPO"
git fetch -q origin main
antes=$(git rev-parse HEAD)
git reset -q --hard origin/main
despues=$(git rev-parse HEAD)

reconstruir=0
[ -f "$ESTADO/primer-arranque-hecho" ] || reconstruir=1
# Un build que falló (red, Docker Hub) se reintenta en la próxima vuelta.
[ -f "$ESTADO/reconstruir-pendiente" ] && reconstruir=1
# grep -q con <<< y no con pipe: con pipefail, el SIGPIPE de git diff daría falso.
# Los archivos de src/ son los que copia Dockerfile.api (lo comprueba
# api/tests/imagen-de-la-api.test.js): si uno cambia, la API cambia.
if [ "$antes" != "$despues" ] && grep -qE '^(api/|Dockerfile\.api$|src/data/(courses|featuredCourses)\.js$|src/data/edvanta/(concurso|presentacionDeCurso|heroesDePortada|escuelas)\.js$)' \
  <<<"$(git diff --name-only "$antes" "$despues")"; then
  reconstruir=1
fi

# Configuración del servidor versionada en el repo (deploy/aws-ec2/).
for f in docker-compose.yml Caddyfile; do
  if [ -f "deploy/aws-ec2/$f" ] && ! cmp -s "deploy/aws-ec2/$f" "$BASE/deploy/$f"; then
    install -m 644 "deploy/aws-ec2/$f" "$BASE/deploy/$f"
    reconstruir=1
  fi
done
if [ "$reconstruir" = 1 ]; then touch "$ESTADO/reconstruir-pendiente"; fi
if [ -f deploy/aws-ec2/actualizar.sh ] && ! cmp -s deploy/aws-ec2/actualizar.sh /usr/local/bin/edvanta-actualizar; then
  install -m 755 deploy/aws-ec2/actualizar.sh /usr/local/bin/edvanta-actualizar.nuevo
  mv /usr/local/bin/edvanta-actualizar.nuevo /usr/local/bin/edvanta-actualizar  # rige desde la próxima vuelta
fi

# 2. Secretos
version=$(aws secretsmanager describe-secret --secret-id "$SECRETO" --output json \
  | jq -r '.VersionIdsToStages | to_entries[] | select(.value | index("AWSCURRENT")) | .key')
secreto_cambio=0
if [ "$version" != "$(cat "$ESTADO/version-secreto" 2>/dev/null || true)" ]; then
  secreto_cambio=1
  tmp=$(mktemp "$BASE/.api.env.XXXXXX")
  chmod 600 "$tmp"
  aws secretsmanager get-secret-value --secret-id "$SECRETO" --query SecretString --output text \
    | jq -r 'to_entries[] | select(.value != null and (.value | tostring) != "")
             | "\(.key)=\(.value | tostring | gsub("[\r\n]"; ""))"' > "$tmp"
  mv "$tmp" "$BASE/api.env"
fi

if ! grep -q '^DATABASE_URL=.' "$BASE/api.env" 2>/dev/null; then
  echo "$version" > "$ESTADO/version-secreto"
  echo "El secreto $SECRETO todavía no tiene DATABASE_URL: la API no arranca."
  exit 0
fi

# 3. Contenedores
if [ "$reconstruir" = 1 ]; then
  echo "Construyendo la API en $despues"
  "${COMPOSE[@]}" up -d --build --remove-orphans
  docker image prune -f >/dev/null
  touch "$ESTADO/primer-arranque-hecho"
  rm -f "$ESTADO/reconstruir-pendiente"
elif [ "$secreto_cambio" = 1 ]; then
  echo "Secreto nuevo ($version): reinicio la API"
  "${COMPOSE[@]}" up -d --force-recreate api
fi
# Recién ahora: si algo de arriba falló (set -e), el secreto se vuelve a aplicar.
echo "$version" > "$ESTADO/version-secreto"

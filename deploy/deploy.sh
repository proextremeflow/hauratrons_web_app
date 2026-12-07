#!/usr/bin/env sh
# Deploy one release of the web app on the server and roll back if it is unhealthy.
#
# Usage: deploy/deploy.sh ENV_FILE IMAGE_REF VERSION
#        deploy/deploy.sh ENV_FILE --previous
#   ENV_FILE   env file for this environment (see deploy/env.example)
#   IMAGE_REF  image to run: registry/name:tag or registry/name@sha256:<digest>
#   VERSION    release identifier reported by /api/health (tag or short commit hash)
#   --previous redeploy the release that was live before the current one
#              (a manual rollback; same health check and automatic fallback)
#
# What it does:
#   1. validates its arguments (they come from workflow inputs, never trust them)
#   2. pulls the image and starts the stack with it
#   3. waits until https://SITE_ADDRESS/api/health answers with exactly VERSION
#   4. on failure restores the previously deployed release and exits non-zero
#
# State (last two releases) is kept in STATE_DIR on the server, not in git.
# Overrides for tests: COMPOSE_FILE, COMPOSE_PROJECT, STATE_DIR, HEALTH_URL,
# HEALTH_RETRIES, HEALTH_DELAY.

set -eu

usage() {
  echo "usage: $0 ENV_FILE IMAGE_REF VERSION | $0 ENV_FILE --previous" >&2
  exit 2
}

case $# in
  2) [ "$2" = "--previous" ] || usage ;;
  3) ;;
  *) usage ;;
esac
ENV_FILE=$1

COMPOSE_FILE=${COMPOSE_FILE:-deploy/compose.yaml}
COMPOSE_PROJECT=${COMPOSE_PROJECT:-hauratrons}
STATE_DIR=${STATE_DIR:-.deploy-state}
HEALTH_RETRIES=${HEALTH_RETRIES:-30}
HEALTH_DELAY=${HEALTH_DELAY:-2}

# --- target release -----------------------------------------------------------

if [ "$2" = "--previous" ]; then
  [ -f "$STATE_DIR/previous" ] || { echo "no previous release recorded" >&2; exit 2; }
  IMAGE=
  VERSION=
  read -r IMAGE VERSION < "$STATE_DIR/previous" || true
else
  IMAGE=$2
  VERSION=$3
fi

# --- validation ---------------------------------------------------------------

case $IMAGE in
  *[!A-Za-z0-9./:@_-]* | '') echo "invalid image reference" >&2; exit 2 ;;
esac
case $VERSION in
  *[!A-Za-z0-9._-]* | '') echo "invalid version" >&2; exit 2 ;;
esac
[ -f "$ENV_FILE" ] || { echo "env file not found: $ENV_FILE" >&2; exit 2; }

# Read one KEY=value line without executing the file.
env_value() {
  grep -E "^$1=" "$ENV_FILE" | head -n 1 | cut -d= -f2-
}

if [ -z "${HEALTH_URL:-}" ]; then
  site=$(env_value SITE_ADDRESS)
  [ -n "$site" ] || { echo "SITE_ADDRESS is not set in $ENV_FILE" >&2; exit 2; }
  HEALTH_URL="https://$site/api/health"
fi

# --- helpers ------------------------------------------------------------------

compose() {
  docker compose --env-file "$ENV_FILE" -p "$COMPOSE_PROJECT" -f "$COMPOSE_FILE" "$@"
}

# start_release IMAGE VERSION
start_release() {
  WEB_IMAGE=$1 APP_VERSION=$2 compose pull web
  WEB_IMAGE=$1 APP_VERSION=$2 compose up -d --no-build --remove-orphans
}

# wait_healthy VERSION: succeeds when /api/health reports exactly that version.
wait_healthy() {
  attempt=0
  while [ "$attempt" -lt "$HEALTH_RETRIES" ]; do
    attempt=$((attempt + 1))
    body=$(curl -fsS --max-time 5 "$HEALTH_URL" 2>/dev/null || true)
    case $body in
      *'"status":"ok"'*"\"version\":\"$1\""*) return 0 ;;
    esac
    sleep "$HEALTH_DELAY"
  done
  return 1
}

# --- deploy -------------------------------------------------------------------

mkdir -p "$STATE_DIR"
previous_image=
previous_version=
if [ -f "$STATE_DIR/current" ]; then
  read -r previous_image previous_version < "$STATE_DIR/current" || true
fi

echo "deploying $VERSION ($IMAGE)"
if start_release "$IMAGE" "$VERSION" && wait_healthy "$VERSION"; then
  if [ -n "$previous_image" ]; then
    echo "$previous_image $previous_version" > "$STATE_DIR/previous"
  fi
  echo "$IMAGE $VERSION" > "$STATE_DIR/current"
  echo "release $VERSION is live"
  exit 0
fi

echo "release $VERSION did not become healthy" >&2
if [ -z "$previous_image" ]; then
  echo "no previous release recorded, nothing to roll back to" >&2
  exit 1
fi

echo "rolling back to $previous_version ($previous_image)" >&2
if start_release "$previous_image" "$previous_version" && wait_healthy "$previous_version"; then
  echo "rolled back to $previous_version; $VERSION was NOT deployed" >&2
else
  echo "ROLLBACK FAILED: $previous_version is not healthy either, manual action required" >&2
fi
exit 1

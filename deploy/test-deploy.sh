#!/usr/bin/env bash
# Tests deploy/deploy.sh against fake `docker` and `curl` commands.
# No containers are started and nothing is deployed; the fakes only record what
# the script asked for and answer the health check from a small state file.
#
# Run: bash deploy/test-deploy.sh

set -u

here=$(cd "$(dirname "$0")" && pwd)
script="$here/deploy.sh"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mkdir -p "$work/bin"
export FAKE_DIR="$work/fake"
mkdir -p "$FAKE_DIR"

# Fake docker: `compose ... up` makes APP_VERSION the live version.
cat > "$work/bin/docker" <<'EOF'
#!/usr/bin/env sh
echo "docker $*" >> "$FAKE_DIR/calls.log"
case " $* " in
  *" up "*) printf '%s' "$APP_VERSION" > "$FAKE_DIR/live" ;;
esac
exit 0
EOF

# Fake curl: healthy unless the live version is the one marked broken.
cat > "$work/bin/curl" <<'EOF'
#!/usr/bin/env sh
live=$(cat "$FAKE_DIR/live" 2>/dev/null || true)
if [ -z "$live" ] || [ "$live" = "${FAKE_BROKEN_VERSION:-}" ]; then
  exit 22
fi
printf '{"status":"ok","version":"%s"}' "$live"
EOF
chmod +x "$work/bin/docker" "$work/bin/curl"
export PATH="$work/bin:$PATH"

printf 'SITE_ADDRESS=staging.example.com\nNEXT_PUBLIC_SITE_URL=https://staging.example.com\n' > "$work/env"
export STATE_DIR="$work/state"
export HEALTH_RETRIES=3 HEALTH_DELAY=0 COMPOSE_FILE=unused.yaml

failures=0
check() { # check DESCRIPTION COMMAND...  (passes when the command succeeds)
  local description=$1
  shift
  if "$@"; then echo "ok   - $description"; else echo "FAIL - $description"; failures=$((failures + 1)); fi
}
check_rc() { # check_rc DESCRIPTION EXIT-CODE  (passes when the exit code is 0)
  check "$1" test "$2" -eq 0
}
run() { sh "$script" "$work/env" "$@" > "$work/out.log" 2>&1; }
state() { cat "$STATE_DIR/$1" 2>/dev/null || echo "-"; }
live() { cat "$FAKE_DIR/live" 2>/dev/null || echo "-"; }

# 1. First release succeeds.
run registry.example/app:v1 v1; rc=$?
check_rc "first release exits 0" "$rc"
check "current = v1" [ "$(state current)" = "registry.example/app:v1 v1" ]
check "no previous yet" [ ! -f "$STATE_DIR/previous" ]

# 2. Second release succeeds and v1 becomes the previous release.
run registry.example/app:v2 v2; rc=$?
check_rc "second release exits 0" "$rc"
check "current = v2" [ "$(state current)" = "registry.example/app:v2 v2" ]
check "previous = v1" [ "$(state previous)" = "registry.example/app:v1 v1" ]

# 3. A broken release is rolled back automatically and reported as failure.
export FAKE_BROKEN_VERSION=v3
run registry.example/app:v3 v3; rc=$?
check "broken release exits non-zero" [ "$rc" -ne 0 ]
check "v2 is live again after rollback" [ "$(live)" = "v2" ]
check "current still v2" [ "$(state current)" = "registry.example/app:v2 v2" ]
check "previous still v1" [ "$(state previous)" = "registry.example/app:v1 v1" ]
check "output says it rolled back" grep -q "rolled back to v2" "$work/out.log"
unset FAKE_BROKEN_VERSION

# 4. A broken first release with nothing to roll back to fails clearly.
rm -rf "$STATE_DIR" "$FAKE_DIR/live"
export FAKE_BROKEN_VERSION=v9
run registry.example/app:v9 v9; rc=$?
check "broken first release exits non-zero" [ "$rc" -ne 0 ]
check "output says there is no previous release" grep -q "nothing to roll back to" "$work/out.log"
check "no state recorded for a failed first release" [ ! -f "$STATE_DIR/current" ]
unset FAKE_BROKEN_VERSION

# 5. Hostile or malformed arguments are rejected before docker is called.
: > "$FAKE_DIR/calls.log"
run 'img; rm -rf /' v1; rc=$?
check "image with shell characters rejected (exit 2)" [ "$rc" -eq 2 ]
run registry.example/app:v1 'v1 && id'; rc=$?
check "version with shell characters rejected (exit 2)" [ "$rc" -eq 2 ]
run '' v1; rc=$?
check "empty image rejected (exit 2)" [ "$rc" -eq 2 ]
check "docker was never called for rejected input" [ ! -s "$FAKE_DIR/calls.log" ]

# 5b. Manual rollback with --previous swaps current and previous.
rm -rf "$STATE_DIR" "$FAKE_DIR/live"
run registry.example/app:v1 v1
run registry.example/app:v2 v2
run --previous; rc=$?
check_rc "--previous exits 0" "$rc"
check "v1 is live after --previous" [ "$(live)" = "v1" ]
check "current = v1 after --previous" [ "$(state current)" = "registry.example/app:v1 v1" ]
check "previous = v2 after --previous" [ "$(state previous)" = "registry.example/app:v2 v2" ]
rm -rf "$STATE_DIR"
run --previous; rc=$?
check "--previous without history exits 2" [ "$rc" -eq 2 ]

# 6. Digest references are accepted.
run registry.example/app@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef v10; rc=$?
check_rc "digest reference accepted" "$rc"

# 7. Missing env file is rejected.
sh "$script" "$work/missing" registry.example/app:v1 v1 > "$work/out.log" 2>&1; rc=$?
check "missing env file rejected (exit 2)" [ "$rc" -eq 2 ]

if [ "$failures" -eq 0 ]; then echo "all checks passed"; else echo "$failures check(s) failed"; fi
exit "$failures"

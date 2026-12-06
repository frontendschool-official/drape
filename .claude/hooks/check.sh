#!/usr/bin/env bash
# Stop: before Claude says it's done, run the type check and unit tests.
# Exit 2 blocks stopping and feeds the failures back to Claude, so it keeps working.
set -u
DIR="$(cd "$(dirname "$0")" && pwd)"
INPUT="$(cat)"
ACTIVE="$(printf '%s' "$INPUT" | node "$DIR/read-json.mjs" stop_hook_active)"
cd "${CLAUDE_PROJECT_DIR:-$DIR/../..}" || exit 0

if ! OUT="$(npm run --silent typecheck 2>&1 && npm test --silent 2>&1)"; then
  if [ "$ACTIVE" = "true" ]; then
    # Already retried once after a Stop hook: let the turn end, so we never loop forever.
    echo "Typecheck/tests still failing after a retry. Stopping so you can take a look." >&2
    exit 0
  fi
  echo "Stop hook: typecheck or tests failed. Fix them before finishing:" >&2
  printf '%s\n' "$OUT" | tail -40 >&2
  exit 2
fi
exit 0

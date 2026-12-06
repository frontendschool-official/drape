#!/usr/bin/env bash
# PostToolUse (Edit|Write): format the edited file with Prettier and lint it with ESLint.
# Exit 2 sends ESLint errors back to Claude so it fixes them.
set -u
DIR="$(cd "$(dirname "$0")" && pwd)"
FILE="$(node "$DIR/read-json.mjs" tool_input.file_path)"
[ -z "$FILE" ] || [ ! -f "$FILE" ] && exit 0

case "$FILE" in
  *.ts|*.tsx|*.js|*.mjs|*.json|*.md|*.css)
    npx --no-install prettier --write "$FILE" >/dev/null 2>&1 || true ;;
esac

case "$FILE" in
  *.ts|*.tsx)
    if ! OUT="$(npx --no-install eslint --fix "$FILE" 2>&1)"; then
      echo "ESLint errors in $FILE:" >&2
      echo "$OUT" >&2
      exit 2
    fi ;;
esac
exit 0

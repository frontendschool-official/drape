#!/usr/bin/env bash
# PreToolUse (Edit|Write): block edits to secrets and to migrations that already exist.
# Exit 2 blocks the tool call, and stderr tells Claude why.
set -u
DIR="$(cd "$(dirname "$0")" && pwd)"
FILE="$(node "$DIR/read-json.mjs" tool_input.file_path)"
[ -z "$FILE" ] && exit 0
NAME="$(basename "$FILE")"

case "$NAME" in
  .env.example) ;;
  .env|.env.*)
    echo "Blocked by PreToolUse hook: .env files are protected. Ask the user to add the value themselves." >&2
    exit 2 ;;
esac

case "$FILE" in
  */drizzle/*.sql)
    if [ -f "$FILE" ] && [ "$NAME" != "seed.sql" ]; then
      echo "Blocked by PreToolUse hook: existing migration $NAME is append-only. Create a new migration with 'npx drizzle-kit generate'." >&2
      exit 2
    fi ;;
esac
exit 0

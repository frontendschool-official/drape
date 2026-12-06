# Chapter 16: Hooks, guardrails that always run

CLAUDE.md and skills are **instructions**: Claude follows them well, but they can be missed. **Hooks** are commands Claude Code runs automatically at fixed moments, every time.

Hooks live in [`.claude/settings.json`](../.claude/settings.json) (project settings, committed for the team). The scripts are in [`.claude/hooks/`](../.claude/hooks).

| Event                                    | Hook                                        | What it does                                                          |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------- |
| `PostToolUse` (`Edit\|Write\|MultiEdit`) | [`format.sh`](../.claude/hooks/format.sh)   | Prettier + ESLint on the edited file; ESLint errors go back to Claude |
| `PreToolUse` (`Edit\|Write\|MultiEdit`)  | [`protect.sh`](../.claude/hooks/protect.sh) | Blocks edits to `.env*` and to existing migrations                    |
| `Stop`                                   | [`check.sh`](../.claude/hooks/check.sh)     | Runs `typecheck` + `npm test` before Claude finishes                  |

**Exit code 2** is the key. On `PreToolUse` it blocks the tool call. On `Stop` it stops Claude from finishing and sends stderr back to it, so it keeps working until the checks pass. (`check.sh` lets the turn end after one retry, so it can never loop forever.)

Try it:

```
Add STRIPE_KEY to .env
→ ✗ Blocked by PreToolUse hook: .env files are protected
```

The scripts need Node (already required by the project). Review hooks before you use them: they run shell commands on your machine.

## Common mistake

Writing "please remember to run lint" in CLAUDE.md and hoping. If something must happen every time, make it a hook.

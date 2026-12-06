# Chapter 19: Where Claude failed + the cheat sheet

## Where Claude failed during this build, and the fix

| What went wrong                                         | Fix                                | Where              |
| ------------------------------------------------------- | ---------------------------------- | ------------------ |
| Given only a screenshot, it guesses spacing and colours | Figma MCP + frame links            | ch01               |
| Wrong button style and price weight on the Product page | Update the skill, add an example   | ch05               |
| Cart badge said 3 instead of 2                          | Run it, give exact repro steps     | ch08 (two commits) |
| Trusted the price sent from the browser                 | Skill rule: never trust the client | ch12 (two commits) |
| Orders table had no row level security                  | Security agent + RLS migration     | ch15               |

**The pattern:** Claude is fast and usually right. Your job is to give it **real context**, **clear rules**, and **ways to check its work**.

## Cheat sheet

| Topic          | Command / file                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| Figma MCP      | `claude mcp add --scope project --transport http figma https://mcp.figma.com/mcp` → `/mcp` → Authenticate |
| Project memory | `/init` · short `CLAUDE.md` (+ `app/CLAUDE.md`, `app/api/CLAUDE.md`)                                      |
| Skills         | `.claude/skills/<name>/SKILL.md` (name + description decide when it loads)                                |
| Plan first     | Shift+Tab → plan mode                                                                                     |
| Context        | `/context` · `/compact <what to keep>` · `/clear` between tasks                                           |
| Agents         | `.claude/agents/*.md` · `/agents`                                                                         |
| Supabase MCP   | `?project_ref=<dev>&read_only=true`, never production                                                     |
| Hooks          | `.claude/settings.json` · exit 2 = block                                                                  |
| Ship           | `gh pr create` · GitHub Actions · Vercel · secrets in GitHub/Vercel only                                  |

Claude Code changes often. Check the docs for the latest commands: https://code.claude.com/docs

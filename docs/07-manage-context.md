# Chapter 07: Manage context mid-build

Everything Claude knows in a session lives in its **context window**: your messages, its replies, every file it read, tool results, CLAUDE.md and the MCP tools. Think of it as a desk. The more you pile on it, the harder it is to find what matters.

**Signs of a full context:** it forgets earlier decisions, answers get slower, it re-asks settled questions.

## The three tools

| Command                   | What it does                                                 | When                                                                                               |
| ------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `/context`                | Shows how much of the window is used, and by what            | Whenever things feel off                                                                           |
| `/compact <what to keep>` | Summarises the conversation and frees space                  | Inside a long task. Say what to keep, e.g. `/compact keep the cart decisions and the design rules` |
| `/clear`                  | Starts a fresh conversation. CLAUDE.md and skills still load | Between different tasks                                                                            |

And the fourth one: **give less.** One Figma frame, not the whole file. Exact files, not the whole repo. One task per conversation.

## Quick check

You finished the product page and now want to fix a cart bug. Compact or clear? **Clear.** It is a different task.

## Common mistake

Never clearing: one chat runs all day across five tasks, and the answers slowly get worse. Compact inside a task, clear between tasks.

_No code changes in this chapter._

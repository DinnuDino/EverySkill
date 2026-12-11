# Portable command pack

`commands/` uses the OpenCode and Claude Code Markdown format. This directory carries the same
two EverySkill commands in formats other harnesses can adopt without understanding that
frontmatter.

| Command | What it does | Universal | Codex | Gemini |
|---|---|---|---|---|
| `/unslop` | Remove AI slop from UI or prose | `universal/unslop.md` | `codex/unslop.md` | `gemini/unslop.toml` |
| `/teachme` | Build or resume a personal study plan | `universal/teachme.md` | `codex/teachme.md` | `gemini/teachme.toml` |

## Install

**Codex CLI** — copy `codex/*.md` into `~/.codex/prompts/`, then run `/unslop` or `/teachme`.
Codex substitutes `$ARGUMENTS`.

**Gemini CLI** — copy `gemini/*.toml` into `.gemini/commands/` in the workspace (or the global
commands directory), then run `/unslop` or `/teachme`. Gemini substitutes `{{args}}`.

**Claude Code and OpenCode** — use `commands/ai-slop-removal.md` and
`commands/personal-tutoring.md`; both hosts read that format directly.

**Any other harness** — use `universal/*.md`. They have no frontmatter and no host-specific
placeholders: paste the body into a chat, a system prompt, or whatever prompt slot the harness
offers, replace the request block, and send it. If the harness cannot load skills by name, the
prompt tells the agent to read the skill file directly.

The EverySkill installer reads `commandSource` from `system-instructions.json`, so Codex and
Gemini receive the matching format automatically instead of the OpenCode Markdown files.

## What cannot be shipped as a file

- `/init` and `/review` are implemented by each host. A prompt file with those names would
  shadow the host's own command, so this pack does not define them.
- `/goal` and `/automation` depend on OpenCode runtime state and its scheduler. No prompt file
  can reproduce them.
- `/cloudflare-docs:*` and `/rea:*` are MCP prompts. They appear only when the host exposes MCP
  prompts as commands. Install the matching entry from `mcp/servers.json` and check the host's
  MCP prompt support.

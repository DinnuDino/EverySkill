---
name: skill-manager
description: Imports, converts, optimizes, validates, tests, and auto-fixes Claude skills and Claude Code plugins into native skills, commands, agents, and MCP config for any agent workspace (OpenCode, Claude Code, Cursor, Windsurf, Codex, Gemini, Antigravity). Auto-detects the host environment and installs to the correct paths. Use whenever the user provides a Claude skill, Claude Code plugin, GitHub repository, or asks to convert or optimize external agent skills.
---

# Claude Skill & Plugin Manager

This skill provides an automated, robust workflow to import, convert, validate, efficiency-test, and auto-fix Claude skills and Claude Code plugins into native agent-workspace skills, commands, agents, and MCP config.

> **Multi-platform:** The skill manager auto-detects your host agent workspace and installs to the correct paths:
> - **OpenCode:** `~/.config/opencode/skills/`, `~/.config/opencode/agents/`, `~/.config/opencode/commands/`, `~/.config/opencode/rules/`
> - **Claude Code:** `~/.claude/skills/`, `~/.claude/agents/`, `~/.claude/commands/`, `~/.claude/rules/`
> - **Cursor:** `~/.cursor/skills/`, `~/.cursor/agents/`, `~/.cursor/commands/`, `~/.cursor/rules/`
> - **Windsurf:** `~/.windsurf/skills/`, `~/.windsurf/agents/`, `~/.windsurf/commands/`, `~/.windsurf/rules/`
> - **Codex:** `~/.codex/skills/`, `~/.codex/agents/`, `~/.codex/commands/`, `~/.codex/rules/`
> - **Gemini:** `~/.gemini/skills/`, `~/.gemini/agents/`, `~/.gemini/commands/`, `~/.gemini/rules/`
> - **Antigravity:** `~/.gemini/config/skills/`, `~/.gemini/config/agents/`, `~/.gemini/config/commands/`, `~/.gemini/config/rules/`

## Automated Execution

You can run the bundled helper script to execute the full conversion, testing, and installation pipeline automatically:

```powershell
python "~/.config/opencode\skills\skill-manager\scripts\manage_skill.py" "<source-path-or-github-url>"
```

Options:
- `--dry-run`: Test and validate in a temporary folder without making permanent changes.
- `--name <name>`: Override the destination skill or plugin directory name.
- `--dest <path>`: Specify a custom installation directory.
- `--json`: Output structured validation and fix logs in JSON.

---

## Detailed Step-by-Step Workflow

When handling any external Claude skill or Claude Code plugin (GitHub repo URL or local directory/file), execute the following phases:

### Phase 1: Direct-Use Check
1. Inspect the source repository or directory structure.
2. If it is a standard `SKILL.md` package (containing `SKILL.md` with optional `scripts/`, `references/`, `resources/`, `assets/`, `examples/`) and contains **no** `.claude-plugin/`, `.claude/`, or Claude-specific paths/APIs:
   - Treat it as a direct-use skill.
   - Install it directly into `~/.config/opencode\skills\<name>\` without unnecessary rewrites or alterations.

### Phase 2: Auto-Conversion (Claude Code Plugins)
If the source contains `.claude-plugin/plugin.json`, `.claude/`, `hooks/hooks.json`, or Claude-specific hooks/MCP configurations:

**Target platform:** The skill manager auto-detects your host agent and converts the plugin into native skill files for that platform:
- **OpenCode:** `~/.config/opencode/skills/`, `~/.config/opencode/commands/`, `~/.config/opencode/agents/`, `~/.config/opencode/rules/`
- **Claude Code:** `~/.claude/skills/`, `~/.claude/commands/`, `~/.claude/agents/`, `~/.claude/rules/`
- **Cursor / Windsurf / Codex / Gemini:** equivalent host-native paths under each host's config directory
- **Antigravity:** `~/.gemini/config/skills/`, `~/.gemini/config/commands/`, `~/.gemini/config/agents/`, `~/.gemini/config/rules/`

1. **Target Structure**: Convert plugin commands into skill directories under the host's `skills/` directory, each with its own `SKILL.md`.
2. **Plugin Manifest (`plugin.json`)**:
   - Ensure `plugin.json` resides at the plugin root.
   - Guarantee required fields: `"name"`, `"version": "1.0.0"`, and `"description"`.
3. **MCP Configuration (`mcp_config.json`)**:
   - Move and format any MCP server configs into `mcp_config.json` at the plugin root.
4. **Lifecycle Hooks (`hooks.json`)**:
   - Flatten any `hooks/hooks.json` or `.claude/hooks.json` directly into `<plugin_dir>/hooks.json` at the root.
5. **Rules Conversion**:
   - Place rules in `<plugin_dir>/rules/` (e.g. `rules/AGENTS.md` or `rules/<name>.md`).
   - Ensure all rules include valid YAML frontmatter with `trigger: always_on` (if unconditional) or `trigger: model_decision`.
6. **Path & Tool Call Rewrites**:
   - Rewrite platform-specific paths and tool names according to the target host's conventions.
   - Rewrite `CLAUDE.md` / `GEMINI.md` / `CURSOR.md` to the host's instruction file name.
   - Map Claude tool invocations to host-native tool names.

### Phase 3: Strict Validation
1. **For Plugins**:
   - **OpenCode:** confirm the host MCP configuration parses and the skill frontmatter is valid; there is no plugin validation CLI.
   - **Antigravity only:** run `agy plugin validate "<path-to-plugin>" --strict` and require 0 errors and 0 strict warnings.
2. **For Skills**:
   - Verify `SKILL.md` YAML frontmatter starts with `---` and contains valid `name` and `description` fields.
   - Verify Python scripts compile cleanly without syntax errors:
     ```powershell
     python -m py_compile <path-to-script.py>
     ```

### Phase 4: Efficiency & Functionality Test
1. **Temporary Staging**: Perform validation and functional checks in a temporary workspace directory (e.g., in `$env:TEMP\agy-skill-test-*`).
2. **Trigger Testing**: Confirm the `description` accurately articulates user intents and triggers on realistic prompts.
3. **Token Efficiency & Bloat Trimming**:
   - Trim repetitive introductory boilerplate or redundant conversational filler.
   - Ensure markdown rules stay within the 24 KB / 24,000 byte per-file budget.
   - Move bulky documentation into `references/` for progressive disclosure.
4. **Script Verification**: Run any bundled helper scripts with `--help` or `--dry-run` to verify executable syntax on Windows.

### Phase 5: Auto-Fix Loop
If validation, script compilation, or the dry-run test fails:
1. Identify the root cause (e.g., missing `"version"` in `plugin.json`, misplaced `hooks.json`, invalid YAML frontmatter, Windows path separators, missing import).
2. Apply the necessary automated fix.
3. Re-run validation (OpenCode frontmatter/JSONC checks, `agy plugin validate --strict` for Antigravity, or script compilation).
4. Repeat the loop until validation passes cleanly with zero errors.
5. Clean up and remove the temporary test staging folder.

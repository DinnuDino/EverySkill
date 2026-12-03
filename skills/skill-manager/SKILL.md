---
name: skill-manager
description: Imports, converts, optimizes, validates, tests, and auto-fixes Claude skills and Claude Code plugins into native OpenCode skills, commands, agents, and MCP config (with optional Antigravity packaging). Use whenever the user provides a Claude skill, Claude Code plugin, GitHub repository, or asks to convert or optimize external agent skills.
---

# Claude Skill & Plugin Manager for OpenCode

This skill provides an automated, robust workflow to import, convert, validate, efficiency-test, and auto-fix Claude skills and Claude Code plugins for OpenCode.

> **OpenCode vs Antigravity:** OpenCode is the default target.
> - **OpenCode:** skills go in `~/.config/opencode\skills\<name>\`, commands in `...\commands\`, agents in `...\agents\`, MCP servers in the host MCP configuration, and rules in `...\AGENTS.md` or `...\rules\reference\`.
> - **Antigravity (legacy):** the `agy plugin` pipeline and `.gemini` paths below apply only when the user explicitly targets Antigravity. Do not use them for OpenCode.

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

**OpenCode target:** create one skill directory per plugin skill under `~/.config/opencode\skills\`, copy commands to `...\commands\`, agents to `...\agents\`, and merge MCP servers into the host MCP configuration. The steps below describe the legacy Antigravity packaging path.
1. **Target Structure**: Convert into a native Antigravity plugin located in `~/.gemini\config\plugins\<plugin-name>\`.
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
   - Rewrite `~/.claude/` to `~/.gemini/` and `.claude/` to `.gemini/` or `.agents/`.
   - Rewrite `CLAUDE.md` to `GEMINI.md` and `CURSOR.md` to `AGENTS.md`.
   - Map Claude tool invocations to Antigravity primitives:
     - `Bash` -> `bash`
     - `View` -> `read`
     - `Edit` / `StrReplace` -> `edit`
     - `Write` -> `write`
     - `Grep` -> `grep`
     - `Find` -> `find_by_name`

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

#!/usr/bin/env python3
"""
Claude Skill & Plugin Manager for Antigravity (manage_skill.py)
Imports, translates, validates, tests, and auto-fixes Claude skills and plugins
for Google Antigravity on Windows/cross-platform.
"""

import argparse
import json
import os
import py_compile
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path
from typing import Dict, List, Optional, Tuple

TOOL_REPLACEMENTS = [
    (r"\bView\b", "read_file"),
    (r"\bEdit\b", "edit_file"),
    (r"\bStrReplace\b", "edit_file"),
    (r"\bWrite\b", "write_file"),
    (r"\bBash\b", "run_command"),
    (r"\bGrep\b", "grep_search"),
    (r"\bFind\b", "find_by_name"),
    (r"\bLS\b", "list_dir"),
    (r"\bWebSearch\b", "search_web"),
    (r"\bFetch\b", "read_url_content"),
    (r"\bCLAUDE\.md\b", "GEMINI.md"),
    (r"\bCURSOR\.md\b", "AGENTS.md"),
    (r"\b\.claude\b", ".gemini"),
    (r"~/\.claude\b", "~/.gemini"),
    (r"Claude Code", "Google Antigravity"),
    (r"\bClaude\b", "Antigravity"),
]

# ---------------------------------------------------------------------------
# Platform detection — the skill manager adapts to whatever host agent the
# user is running (OpenCode, Claude Code, Cursor, Windsurf, Codex, Gemini,
# Antigravity, etc.).  It never hardcodes Antigravity as the default.
# ---------------------------------------------------------------------------

WORKSPACE_CONFIGS: dict[str, dict] = {
    "opencode": {
        "skills_dir": "~/.config/opencode/skills",
        "agents_dir": "~/.config/opencode/agents",
        "commands_dir": "~/.config/opencode/commands",
        "rules_dir": "~/.config/opencode/rules",
        "mcp_config": "~/.config/opencode/mcp.json",
        "markdown_file": "AGENTS.md",
        "tool_replacements": {
            r"\bView\b": "read_file",
            r"\bEdit\b": "edit_file",
            r"\bStrReplace\b": "edit_file",
            r"\bWrite\b": "write_file",
            r"\bBash\b": "run_command",
            r"\bGrep\b": "grep_search",
            r"\bFind\b": "find_by_name",
            r"\bLS\b": "list_dir",
            r"\bWebSearch\b": "search_web",
            r"\bFetch\b": "read_url_content",
        },
        "config_rewrites": {
            r"\bCLAUDE\.md\b": "AGENTS.md",
            r"\bCURSOR\.md\b": "AGENTS.md",
            r"\bGEMINI\.md\b": "AGENTS.md",
            r"~/\.claude\b": "~/.config/opencode",
            r"~/\.gemini\b": "~/.config/opencode",
            r"~/\.cursor\b": "~/.config/opencode",
            r"~/\.windsurf\b": "~/.config/opencode",
            r"~/\.codex\b": "~/.config/opencode",
            r"Claude Code": "OpenCode",
            r"\bClaude\b": "OpenCode",
        },
    },
    "claude-code": {
        "skills_dir": "~/.claude/skills",
        "agents_dir": "~/.claude/agents",
        "commands_dir": "~/.claude/commands",
        "rules_dir": "~/.claude/rules",
        "mcp_config": "~/.claude/mcp.json",
        "markdown_file": "CLAUDE.md",
        "tool_replacements": {
            r"\bView\b": "read_file",
            r"\bEdit\b": "edit_file",
            r"\bStrReplace\b": "edit_file",
            r"\bWrite\b": "write_file",
            r"\bBash\b": "run_command",
            r"\bGrep\b": "grep_search",
            r"\bFind\b": "find_by_name",
            r"\bLS\b": "list_dir",
            r"\bWebSearch\b": "search_web",
            r"\bFetch\b": "read_url_content",
        },
        "config_rewrites": {
            r"\bGEMINI\.md\b": "CLAUDE.md",
            r"\bAGENTS\.md\b": "CLAUDE.md",
            r"\bCURSOR\.md\b": "CLAUDE.md",
            r"~/\.gemini\b": "~/.claude",
            r"~/\.config/opencode\b": "~/.claude",
            r"~/\.cursor\b": "~/.claude",
            r"~/\.windsurf\b": "~/.claude",
            r"~/\.codex\b": "~/.claude",
            r"Claude Code": "Claude Code",
            r"\bClaude\b": "Claude Code",
        },
    },
    "cursor": {
        "skills_dir": "~/.cursor/skills",
        "agents_dir": "~/.cursor/agents",
        "commands_dir": "~/.cursor/commands",
        "rules_dir": "~/.cursor/rules",
        "mcp_config": "~/.cursor/mcp.json",
        "markdown_file": "AGENTS.md",
        "tool_replacements": {},
        "config_rewrites": {
            r"\bCLAUDE\.md\b": "AGENTS.md",
            r"\bGEMINI\.md\b": "AGENTS.md",
            r"~/\.claude\b": "~/.cursor",
            r"~/\.gemini\b": "~/.cursor",
            r"~/\.config/opencode\b": "~/.cursor",
            r"~/\.windsurf\b": "~/.cursor",
            r"~/\.codex\b": "~/.cursor",
        },
    },
    "windsurf": {
        "skills_dir": "~/.windsurf/skills",
        "agents_dir": "~/.windsurf/agents",
        "commands_dir": "~/.windsurf/commands",
        "rules_dir": "~/.windsurf/rules",
        "mcp_config": "~/.windsurf/mcp.json",
        "markdown_file": "AGENTS.md",
        "tool_replacements": {},
        "config_rewrites": {
            r"\bCLAUDE\.md\b": "AGENTS.md",
            r"\bGEMINI\.md\b": "AGENTS.md",
            r"~/\.claude\b": "~/.windsurf",
            r"~/\.gemini\b": "~/.windsurf",
            r"~/\.config/opencode\b": "~/.windsurf",
            r"~/\.cursor\b": "~/.windsurf",
            r"~/\.codex\b": "~/.windsurf",
        },
    },
    "codex": {
        "skills_dir": "~/.codex/skills",
        "agents_dir": "~/.codex/agents",
        "commands_dir": "~/.codex/commands",
        "rules_dir": "~/.codex/rules",
        "mcp_config": "~/.codex/mcp.json",
        "markdown_file": "AGENTS.md",
        "tool_replacements": {},
        "config_rewrites": {
            r"\bCLAUDE\.md\b": "AGENTS.md",
            r"\bGEMINI\.md\b": "AGENTS.md",
            r"~/\.claude\b": "~/.codex",
            r"~/\.gemini\b": "~/.codex",
            r"~/\.config/opencode\b": "~/.codex",
            r"~/\.cursor\b": "~/.codex",
            r"~/\.windsurf\b": "~/.codex",
        },
    },
    "gemini": {
        "skills_dir": "~/.gemini/skills",
        "agents_dir": "~/.gemini/agents",
        "commands_dir": "~/.gemini/commands",
        "rules_dir": "~/.gemini/rules",
        "mcp_config": "~/.gemini/mcp.json",
        "markdown_file": "GEMINI.md",
        "tool_replacements": {},
        "config_rewrites": {
            r"\bCLAUDE\.md\b": "GEMINI.md",
            r"\bAGENTS\.md\b": "GEMINI.md",
            r"\bCURSOR\.md\b": "GEMINI.md",
            r"~/\.claude\b": "~/.gemini",
            r"~/\.config/opencode\b": "~/.gemini",
            r"~/\.cursor\b": "~/.gemini",
            r"~/\.windsurf\b": "~/.gemini",
            r"~/\.codex\b": "~/.gemini",
        },
    },
    "antigravity": {
        "skills_dir": "~/.gemini/config/skills",
        "agents_dir": "~/.gemini/config/agents",
        "commands_dir": "~/.gemini/config/commands",
        "rules_dir": "~/.gemini/config/rules",
        "mcp_config": "~/.gemini/config/mcp.json",
        "markdown_file": "GEMINI.md",
        "tool_replacements": {
            r"\bView\b": "read_file",
            r"\bEdit\b": "edit_file",
            r"\bStrReplace\b": "edit_file",
            r"\bWrite\b": "write_file",
            r"\bBash\b": "run_command",
            r"\bGrep\b": "grep_search",
            r"\bFind\b": "find_by_name",
            r"\bLS\b": "list_dir",
            r"\bWebSearch\b": "search_web",
            r"\bFetch\b": "read_url_content",
            r"\bCLAUDE\.md\b": "GEMINI.md",
            r"\bCURSOR\.md\b": "GEMINI.md",
            r"~/\.claude\b": "~/.gemini",
            r"~/\.config/opencode\b": "~/.gemini",
            r"~/\.cursor\b": "~/.gemini",
            r"~/\.windsurf\b": "~/.gemini",
            r"~/\.codex\b": "~/.gemini",
            r"Claude Code": "Google Antigravity",
            r"\bClaude\b": "Antigravity",
        },
        "config_rewrites": {},
    },
}

DEFAULT_SKILLS_DIR: Path | None = None
DEFAULT_PLUGINS_DIR: Path | None = None
DETECTED_WORKSPACE: str | None = None
PLATFORM_CONFIG: dict | None = None


def detect_workspace() -> tuple[str, dict]:
    """Detect which agent workspace is active on this machine.

    Checks for the presence of each platform's config directory in order of
    preference.  Returns (platform_name, config_dict).  Falls back to
    ``opencode`` when nothing is detected.
    """
    candidates = [
        ("opencode", "~/.config/opencode"),
        ("claude-code", "~/.claude"),
        ("cursor", "~/.cursor"),
        ("windsurf", "~/.windsurf"),
        ("codex", "~/.codex"),
        ("gemini", "~/.gemini"),
        ("antigravity", "~/.gemini/config"),
    ]
    for name, marker in candidates:
        marker_path = Path(os.path.expanduser(marker))
        if marker_path.exists():
            return name, WORKSPACE_CONFIGS[name]
    # Fallback: assume OpenCode
    return "opencode", WORKSPACE_CONFIGS["opencode"]


def init_platform() -> None:
    """Call once at startup to set module-level platform state."""
    global DEFAULT_SKILLS_DIR, DEFAULT_PLUGINS_DIR, DETECTED_WORKSPACE, PLATFORM_CONFIG
    DETECTED_WORKSPACE, PLATFORM_CONFIG = detect_workspace()
    DEFAULT_SKILLS_DIR = Path(os.path.expanduser(PLATFORM_CONFIG["skills_dir"]))
    DEFAULT_PLUGINS_DIR = Path(os.path.expanduser(PLATFORM_CONFIG["agents_dir"]))


def sanitize_name(name: str) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9_-]", "-", name.strip()).strip("-").lower()
    return cleaned or "unnamed-skill"


def parse_frontmatter(content: str) -> Tuple[Dict[str, str], str]:
    meta: Dict[str, str] = {}
    body = content
    if content.startswith("---"):
        parts = content.split("---", 2)
        if len(parts) >= 3:
            raw_yaml = parts[1]
            body = parts[2]
            for line in raw_yaml.splitlines():
                if ":" in line:
                    k, v = line.split(":", 1)
                    meta[k.strip()] = v.strip().strip("\"'")
    return meta, body


def serialize_frontmatter(meta: Dict[str, str], body: str) -> str:
    lines = ["---"]
    for k, v in meta.items():
        if any(c in v for c in ":#[]{}'\"") or "\n" in v:
            lines.append(f'{k}: "{v}"')
        else:
            lines.append(f"{k}: {v}")
    lines.append("---")
    return "\n".join(lines) + "\n" + body.lstrip("\r\n")


def is_claude_plugin(source_dir: Path) -> bool:
    claude_markers = [
        source_dir / ".claude-plugin",
        source_dir / ".claude",
        source_dir / "claude-plugin.json",
        source_dir / "hooks" / "hooks.json",
    ]
    for marker in claude_markers:
        if marker.exists():
            return True

    # Check for hardcoded Claude paths in any .json or .md files
    for root, _, files in os.walk(source_dir):
        for f in files:
            if f.endswith((".json", ".md")):
                try:
                    text = (Path(root) / f).read_text(encoding="utf-8", errors="ignore")
                    if "~/.claude" in text or ".claude-plugin" in text:
                        return True
                except Exception:
                    pass
    return False


def rewrite_text_content(content: str, platform_config: dict | None = None) -> str:
    """Apply platform-specific tool name and path rewrites to content."""
    res = content
    repl = platform_config.get("tool_replacements", {}) if platform_config else {}
    for pattern, rep in repl.items():
        res = re.sub(pattern, rep, res)
    # Apply generic config path rewrites (always safe)
    cfg_rewrites = platform_config.get("config_rewrites", {}) if platform_config else {}
    for pattern, rep in cfg_rewrites.items():
        res = re.sub(pattern, rep, res)
    return res


def trim_prompt_bloat(body: str) -> str:
    # Remove repetitive introductory filler phrases while keeping instructions
    lines = body.splitlines()
    cleaned_lines = []
    skip_empty = False
    for line in lines:
        stripped = line.strip()
        # condense multiple empty lines
        if not stripped:
            if not skip_empty:
                cleaned_lines.append("")
                skip_empty = True
            continue
        skip_empty = False
        cleaned_lines.append(line)
    return "\n".join(cleaned_lines).strip() + "\n"


def validate_skill_structure(skill_dir: Path) -> List[str]:
    errors = []
    skill_file = skill_dir / "SKILL.md"
    if not skill_file.exists():
        skill_file = skill_dir / "skill.md"
    if not skill_file.exists():
        return [f"Missing SKILL.md in {skill_dir}"]

    try:
        content = skill_file.read_text(encoding="utf-8")
    except Exception as e:
        return [f"Failed to read SKILL.md: {e}"]

    meta, body = parse_frontmatter(content)
    if "name" not in meta or not meta["name"].strip():
        errors.append("SKILL.md missing 'name' in frontmatter")
    if "description" not in meta or not meta["description"].strip():
        errors.append("SKILL.md missing 'description' in frontmatter")

    # Check python scripts
    scripts_dir = skill_dir / "scripts"
    if scripts_dir.exists() and scripts_dir.is_dir():
        for script_file in scripts_dir.glob("*.py"):
            try:
                py_compile.compile(str(script_file), doraise=True)
            except py_compile.PyCompileError as pe:
                errors.append(f"Python syntax error in {script_file.name}: {pe}")

    return errors


def validate_plugin_strict(plugin_dir: Path) -> Tuple[bool, str]:
    # Run agy plugin validate --strict
    agy_path = shutil.which("agy") or "agy"
    try:
        proc = subprocess.run(
            [agy_path, "plugin", "validate", str(plugin_dir), "--strict"],
            capture_output=True,
            text=True,
            shell=(os.name == "nt"),
        )
        output = proc.stdout + ("\n" + proc.stderr if proc.stderr else "")
        return (proc.returncode == 0, output.strip())
    except Exception as e:
        return (False, f"Failed to execute agy plugin validate: {e}")


def auto_fix_plugin(plugin_dir: Path, plugin_name: Optional[str] = None) -> List[str]:
    fixes = []
    pname = sanitize_name(plugin_name) if plugin_name else sanitize_name(plugin_dir.name)
    # 1. Check plugin.json
    pjson_path = plugin_dir / "plugin.json"
    pdata = {}
    if pjson_path.exists():
        try:
            pdata = json.loads(pjson_path.read_text(encoding="utf-8"))
        except Exception:
            pdata = {"name": pname}
    else:
        # Check .claude-plugin/plugin.json
        alt_path = plugin_dir / ".claude-plugin" / "plugin.json"
        if alt_path.exists():
            try:
                pdata = json.loads(alt_path.read_text(encoding="utf-8"))
                alt_path.unlink()
                fixes.append("Migrated .claude-plugin/plugin.json to root plugin.json")
            except Exception:
                pdata = {"name": pname}
        else:
            pdata = {"name": pname}

    if "name" not in pdata or not pdata["name"] or pdata["name"] in ("src_dir", "single_file", "repo"):
        pdata["name"] = pname
        fixes.append(f"Set 'name': '{pname}' in plugin.json")
    if "version" not in pdata or not pdata["version"]:
        pdata["version"] = "1.0.0"
        fixes.append("Added 'version': '1.0.0' to plugin.json for strict validation")
    if "description" not in pdata:
        pdata["description"] = f"Native Antigravity plugin for {pdata['name']}"
        fixes.append("Added default description to plugin.json")

    pjson_path.write_text(json.dumps(pdata, indent=2), encoding="utf-8")

    # 2. Hooks relocation: Native plugins must have hooks.json at root
    nested_hooks = plugin_dir / "hooks" / "hooks.json"
    root_hooks = plugin_dir / "hooks.json"
    if nested_hooks.exists() and not root_hooks.exists():
        shutil.move(str(nested_hooks), str(root_hooks))
        fixes.append("Relocated hooks/hooks.json to root hooks.json")
        try:
            nested_hooks.parent.rmdir()
        except OSError:
            pass

    if root_hooks.exists():
        try:
            hdata = json.loads(root_hooks.read_text(encoding="utf-8"))
            if isinstance(hdata, dict) and "hooks" in hdata:
                inner = hdata["hooks"]
                if isinstance(inner, dict):
                    hdata = {f"{pname}-hook": inner}
                    root_hooks.write_text(json.dumps(hdata, indent=2), encoding="utf-8")
                    fixes.append("Normalized Claude hooks.json schema to Antigravity format")
                elif isinstance(inner, list):
                    if not inner:
                        root_hooks.unlink()
                        fixes.append("Removed empty hooks.json")
                    else:
                        hdata = {f"{pname}-hook": {"PreToolUse": inner}}
                        root_hooks.write_text(json.dumps(hdata, indent=2), encoding="utf-8")
                        fixes.append("Normalized list hooks.json schema to Antigravity format")
            elif isinstance(hdata, list) and not hdata:
                root_hooks.unlink()
                fixes.append("Removed empty array hooks.json")
        except Exception:
            pass

    # 3. Rewrite paths in all config and markdown files
    for root, _, files in os.walk(plugin_dir):
        if ".git" in root:
            continue
        for f in files:
            fpath = Path(root) / f
            if fpath.suffix.lower() in (".json", ".md", ".py", ".sh", ".yaml", ".yml"):
                try:
                    raw = fpath.read_text(encoding="utf-8")
                    rewritten = rewrite_text_content(raw, PLATFORM_CONFIG)
                    if rewritten != raw:
                        fpath.write_text(rewritten, encoding="utf-8")
                        fixes.append(f"Rewrote Claude-specific paths/tools in {fpath.name}")
                except Exception:
                    pass

    # 4. Check rules/ for always_on frontmatter
    rules_dir = plugin_dir / "rules"
    if rules_dir.exists() and rules_dir.is_dir():
        for rfile in rules_dir.glob("*.md"):
            try:
                rtext = rfile.read_text(encoding="utf-8")
                rmeta, rbody = parse_frontmatter(rtext)
                modified = False
                if "trigger" not in rmeta:
                    rmeta["trigger"] = "always_on"
                    modified = True
                if "name" not in rmeta:
                    rmeta["name"] = rfile.stem
                    modified = True
                if modified:
                    rfile.write_text(serialize_frontmatter(rmeta, rbody), encoding="utf-8")
                    fixes.append(f"Ensured 'trigger: always_on' in {rfile.name}")
            except Exception:
                pass

    # 5. Convert Claude commands/ to Antigravity skills/<name>/SKILL.md
    commands_dir = plugin_dir / "commands"
    if commands_dir.exists() and commands_dir.is_dir():
        skills_dir = plugin_dir / "skills"
        skills_dir.mkdir(parents=True, exist_ok=True)
        for cmd_file in commands_dir.glob("*.md"):
            raw_cmd_name = sanitize_name(cmd_file.stem)
            cmd_name = raw_cmd_name if raw_cmd_name.startswith(pname) else f"{pname}-{raw_cmd_name}"
            target_skill_dir = skills_dir / cmd_name
            target_skill_dir.mkdir(parents=True, exist_ok=True)
            target_skill_file = target_skill_dir / "SKILL.md"

            raw_text = cmd_file.read_text(encoding="utf-8")
            meta, body = parse_frontmatter(raw_text)
            if "name" not in meta or not meta["name"].strip():
                meta["name"] = cmd_name
            if "description" not in meta or not meta["description"].strip():
                first_line = ""
                for line in body.splitlines():
                    s = line.strip()
                    if s and not s.startswith("#") and len(s) > 10:
                        first_line = s
                        break
                meta["description"] = first_line or f"CLI Anything skill for {cmd_name}"

            rewritten_body = rewrite_text_content(body, PLATFORM_CONFIG)
            target_skill_file.write_text(serialize_frontmatter(meta, rewritten_body), encoding="utf-8")
            fixes.append(f"Converted command {cmd_file.name} to skill skills/{cmd_name}/SKILL.md")

        shutil.rmtree(commands_dir, ignore_errors=True)
        fixes.append("Migrated commands/ directory to native Antigravity skills/")

    return fixes


def auto_fix_skill(skill_dir: Path, skill_name: str) -> List[str]:
    fixes = []
    skill_file = skill_dir / "SKILL.md"
    if not skill_file.exists():
        alt = skill_dir / "skill.md"
        if alt.exists():
            shutil.move(str(alt), str(skill_file))
            fixes.append("Renamed skill.md to SKILL.md")
        else:
            skill_file.write_text(
                f"---\nname: {skill_name}\ndescription: Auto-generated skill for {skill_name}\n---\n\n# {skill_name}\n",
                encoding="utf-8",
            )
            fixes.append("Created missing SKILL.md template")

    content = skill_file.read_text(encoding="utf-8")
    meta, body = parse_frontmatter(content)
    changed = False

    if "name" not in meta or not meta["name"].strip():
        meta["name"] = sanitize_name(skill_name)
        changed = True
        fixes.append(f"Added name: {meta['name']} to SKILL.md frontmatter")

    if "description" not in meta or not meta["description"].strip():
        meta["description"] = f"Antigravity skill for {meta.get('name', skill_name)}."
        changed = True
        fixes.append("Added description to SKILL.md frontmatter")

    rewritten_body = rewrite_text_content(body, PLATFORM_CONFIG)
    trimmed_body = trim_prompt_bloat(rewritten_body)
    if trimmed_body != body:
        changed = True
        fixes.append("Trimmed bloat and updated Claude references in SKILL.md")

    if changed:
        skill_file.write_text(serialize_frontmatter(meta, trimmed_body), encoding="utf-8")

    return fixes


def process_import(
    source: str,
    dest: Optional[str] = None,
    name_override: Optional[str] = None,
    dry_run: bool = False,
) -> Dict[str, object]:
    report: Dict[str, object] = {
        "source": source,
        "type": "unknown",
        "target_path": None,
        "fixes": [],
        "validation_passed": False,
        "validation_output": "",
    }

    temp_stage_dir = Path(tempfile.mkdtemp(prefix="agy_skill_import_"))
    try:
        # Step 1: Fetch source
        src_path = None
        if source.startswith(("http://", "https://")):
            # Clone repo
            print(f"[*] Cloning remote git repository: {source}")
            clone_target = temp_stage_dir / "repo"
            cmd = ["git", "clone", "--depth", "1", source, str(clone_target)]
            res = subprocess.run(cmd, capture_output=True, text=True)
            if res.returncode != 0:
                raise RuntimeError(f"Git clone failed: {res.stderr or res.stdout}")
            src_path = clone_target
        else:
            p = Path(os.path.expanduser(source)).resolve()
            if not p.exists():
                raise FileNotFoundError(f"Source path not found: {source}")
            if p.is_file():
                src_path = temp_stage_dir / "single_file"
                src_path.mkdir(parents=True)
                shutil.copy2(p, src_path / "SKILL.md")
            else:
                src_path = temp_stage_dir / "src_dir"
                shutil.copytree(p, src_path)

        inferred_name = name_override or sanitize_name(src_path.name if src_path.name != "src_dir" else Path(source).name)

        # Step 2: Direct-use vs Claude plugin classification
        is_plugin = is_claude_plugin(src_path)
        report["type"] = "plugin" if is_plugin else "skill"

        if is_plugin:
            print(f"[*] Detected Claude Code plugin structure for: {inferred_name}")
            fixes = auto_fix_plugin(src_path, inferred_name)
            report["fixes"].extend(fixes)

            # Destination
            final_dest = Path(dest) if dest else DEFAULT_PLUGINS_DIR / inferred_name
            report["target_path"] = str(final_dest)

            # Strict validation loop
            passed, val_out = validate_plugin_strict(src_path)
            report["validation_output"] = val_out
            if not passed:
                print("[*] Strict validation warned/failed, running auto-fix pass...")
                more_fixes = auto_fix_plugin(src_path, inferred_name)
                report["fixes"].extend(more_fixes)
                passed, val_out = validate_plugin_strict(src_path)
                report["validation_output"] = val_out

            report["validation_passed"] = passed

            if not dry_run and passed:
                final_dest.parent.mkdir(parents=True, exist_ok=True)
                if final_dest.exists():
                    shutil.rmtree(final_dest)
                shutil.copytree(src_path, final_dest)
                print(f"[✓] Installed native Antigravity plugin at: {final_dest}")

        else:
            print(f"[*] Detected standard skill folder for: {inferred_name}")
            fixes = auto_fix_skill(src_path, inferred_name)
            report["fixes"].extend(fixes)

            final_dest = Path(dest) if dest else DEFAULT_SKILLS_DIR / inferred_name
            report["target_path"] = str(final_dest)

            errors = validate_skill_structure(src_path)
            if errors:
                print(f"[*] Skill validation encountered issues: {errors}")
                more_fixes = auto_fix_skill(src_path, inferred_name)
                report["fixes"].extend(more_fixes)
                errors = validate_skill_structure(src_path)

            passed = (len(errors) == 0)
            report["validation_passed"] = passed
            report["validation_output"] = "\n".join(errors) if errors else "✔ Skill validation passed"

            if not dry_run and passed:
                final_dest.parent.mkdir(parents=True, exist_ok=True)
                if final_dest.exists():
                    shutil.rmtree(final_dest)
                shutil.copytree(src_path, final_dest)
                print(f"[✓] Installed global skill at: {final_dest}")

    finally:
        # Clean up temporary test/staging directory
        shutil.rmtree(temp_stage_dir, ignore_errors=True)

    return report


def main():
    parser = argparse.ArgumentParser(description="Antigravity Claude Skill & Plugin Manager")
    parser.add_argument("source", help="Path to folder, SKILL.md, or GitHub repo URL")
    parser.add_argument("--dest", help="Custom destination folder")
    parser.add_argument("--name", help="Override skill/plugin name")
    parser.add_argument("--dry-run", action="store_true", help="Perform staging test and validation without permanent installation")
    parser.add_argument("--json", action="store_true", help="Output summary in JSON format")

    args = parser.parse_args()
    init_platform()
    report = process_import(args.source, dest=args.dest, name_override=args.name, dry_run=args.dry_run)

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print("\n" + "=" * 50)
        print("IMPORT & VALIDATION REPORT")
        print("=" * 50)
        print(f"Type:             {report['type']}")
        print(f"Target Path:      {report['target_path']}")
        print(f"Validation:       {'PASSED' if report['validation_passed'] else 'FAILED'}")
        if report["fixes"]:
            print("Auto-Fixes:")
            for fix in report["fixes"]:
                print(f"  - {fix}")
        if report["validation_output"]:
            print("Validation Output:")
            print(report["validation_output"])
        print("=" * 50)

    if not report["validation_passed"]:
        sys.exit(1)


if __name__ == "__main__":
    main()

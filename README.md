<!-- GRAPHIFY-INDEX | Total Lines: 260
- # EverySkill (L1)
- Header & description (L3-L11)
- ## What this is (L13-L23)
- ## The whole loop is covered (L25-L46)
- ## Why it is different (L48-L67)
- ## What's inside (L69-L88)
- ## Install (L90-L166)
- ## System instructions (L167-L183)
- ## MCP servers (L185-L201)
- ## Security workflow (L203-L212)
- ## Provenance (L214-L238)
- ## Repository principles (L240-L246)
- ## License and credits (L248-L260)
-->
# EverySkill

**Most of what a vibecoder needs, installed once.**

EverySkill is not one skill for one task. It is **708 skills**, **79 agents**, **9 MCP
servers**, and 126 rule references covering the whole build loop — idea, plan, code, debug,
test, secure, ship — plus the work around it: design, video, games, research, reverse
engineering, and running agents themselves.

Install it into any agent workspace. It reads the real OS, CPU, RAM, and runtimes and scales
to that host instead of assuming a fixed machine profile.

## What this is

- A portable **skill catalog** organized by use: engineering, security, debugging, testing,
  game development, video, design, research, reverse engineering, browsing, writing, and more.
- A set of **system instructions** that an installer agent merges into the host agent's
  system prompt or instruction file.
- **Agent definitions**, **slash commands**, **rule references**, **MCP server definitions**,
  and **CLI helpers** that ship with the catalog.
- A **security workflow** that pairs Semgrep MCP with deep-audit skills.
- A **no-secrets** repository: credentials are always environment variables or host OAuth,
  never committed files.

## The whole loop is covered

Most skill packs stop at “write a function.” This one keeps going when the task changes.

| Stage | What you get |
|---|---|
| **Idea and planning** | Brainstorming, spec-driven development, PRDs, task breakdown, plan execution, goal prompting, and structured ways to move when the request is under-specified |
| **Building** | Language and framework playbooks for Python, TypeScript, Go, Rust, Java/Spring, Kotlin, C#, C++, PHP/Laravel, Ruby/Rails, Swift, Dart/Flutter, and Perl — plus React, Next.js, Vue, Nuxt, Angular, Django, FastAPI, NestJS, Prisma, Postgres, MySQL, Redis, ClickHouse, Docker, Kubernetes, and Terraform |
| **Debugging** | Systematic debugging, error recovery, change-impact analysis, regression hunting, second-opinion review, and 12 build/compile resolvers for failing toolchains |
| **Testing** | TDD, property-based tests, mutation testing, coverage analysis, eval harnesses, sanitizers, and fuzzing with libFuzzer, AFL++, Atheris, cargo-fuzz, libAFL, and OSS-Fuzz |
| **Security** | Threat modeling, secure-contract review, static analysis, Semgrep rule authoring, supply-chain risk, YARA, CVSS scoring, constant-time and memory-zeroization audits, false-positive verification, and an OWASP perimeter audit |
| **Frontend and design** | UI/UX guidance, design systems, accessibility, responsive layout, React and Vue performance, frontend design direction, and liquid-glass styling |
| **Games** | 80 skills across Godot, Unity, Unreal, Ebitengine, Bevy, Phaser, PixiJS, three.js, Defold, LÖVE, pygame, and Roblox — gameplay, shaders, AI, UI, audio, and shipping |
| **Video and motion** | Remotion, HyperFrames, invideo, Manim, captions, timelines, render pipelines, and frame-by-frame animation cloning from a reference |
| **Research and web** | Deep research, academic and patent databases, OSINT, stealth browsing, recursive crawling, batch scraping, and structured extraction |
| **Reverse engineering** | Native, managed, Electron, firmware, and browser targets; decompilation, version diffing, and evidence export |
| **Agent operations** | Loop engineering, parallel dispatch, subagent design, context engineering, token and cost tracking, harness audits, and eval-driven development |
| **Shipping** | Git workflow, worktrees, PR review, GitHub triage, CI/CD, deployment patterns, and an open-source release pipeline |
| **Learning** | A personal tutor that builds day-by-day study plans and tracks weak spots |

That breadth is the point: when the task moves from “build this screen” to “why does the
build fail” to “is this safe to ship,” you do not go looking for another pack.

## Why it is different

- **Coverage, not a demo.** 708 skills across the full loop, including a 407-skill archived
  engineering library for the long tail: framework patterns, compliance, infra, data,
  networks, and niche tooling. Most packs cover one stage; this covers the pipeline.
- **Depth where it matters.** Security is not a single checker: it pairs Semgrep with threat
  modeling, variant analysis, supply-chain review, and false-positive verification. Testing
  is not a single TDD note: it includes fuzzing harnesses and sanitizers.
- **Task-shaped loading.** Large libraries expose an `INDEX.md` and a router, so the agent
  loads the two or three skills a task needs instead of dragging 708 into context.
- **Hardware-adaptive.** The instructions tell the agent to read the real OS, CPU, RAM, GPU,
  and runtimes, then scale concurrency, model size, and render settings to that host. There
  are no fixed machine profiles.
- **Workspace-adaptive.** The installer detects the host agent and writes to the correct
  instruction file and content directories.
- **Tested broadly.** EverySkill has been tested with many models and workspaces.

Names describe the job (`ai-slop-removal`, `video-render`, `reverse-engineering`) so you can
find a capability without knowing which project popularized it. That is a discoverability
detail, not the pitch.

## What's inside

| Path | Contents |
|---|---|
| `system-instructions.md` | Portable operating instructions for any agent |
| `system-instructions.json` | Install manifest: targets, paths, managed-block markers, safety rules |
| `skills/` | 708 skills across 106 top-level groups |
| `skills/USE-INDEX.md` | Catalog index with per-group counts |
| `agents/` | 79 role-based agent definitions, including `everyskill-installer` |
| `commands/` | Repo-defined slash commands: `ai-slop-removal` (`/unslop`) and `personal-tutoring` (`/teachme`) |
| `prompts/` | Portable copies of both commands for Codex, Gemini, and harnesses without a skill or command loader |
| `rules/reference/` | 126 deep reference rules |
| `mcp/servers.json` | 9 portable MCP server definitions, no credentials |
| `cli/` | Helper scripts for skill management, de-slopping, and tutoring |
| `agents/_manifest.csv` | Source manifest for the agent set |

Skill libraries include active engineering skills, a 407-skill archived engineering library,
agent workflows, security auditing, game development, reverse engineering, stealth browsing,
video production, UI/UX, open-source tooling, and personal tutoring. Three directories ship
plugins rather than skills (`git-cleanup`, `insecure-defaults`, `security-guidance`); their
commands and hooks live inside those folders.

## Install

### Option 1 — let the installer agent do it

From the target workspace, give your agent this prompt:

```text
Clone https://github.com/DinnuDino/EverySkill.git first.

Then read system-instructions.json and agents/everyskill-installer.md from the EverySkill repo. Install EverySkill into this workspace. Merge the managed instruction block, copy the catalog content I ask for, and register MCP servers without writing any credentials.
```

The installer:

1. Reads `system-instructions.json` to find the host's instruction file and directories.
2. Backs up the target instruction file.
3. Merges only the block between `<!-- BEGIN EVERYSKILL INSTRUCTIONS -->` and
   `<!-- END EVERYSKILL INSTRUCTIONS -->`.
4. Copies skills, agents, commands, and rules when requested.
5. Translates `mcp/servers.json` into the host's MCP format.
6. Validates the result and reports what changed.

### Option 2 — manual install per workspace

**OpenCode**

| EverySkill | Target |
|---|---|
| `system-instructions.md` | `~/.config/opencode/AGENTS.md` (managed block) |
| `skills/` | `~/.config/opencode/skills/` |
| `agents/` | `~/.config/opencode/agents/` |
| `commands/` | `~/.config/opencode/commands/` |
| `rules/` | `~/.config/opencode/rules/` |
| `mcp/servers.json` | translate into the host MCP config |

**Claude Code**

| EverySkill | Target |
|---|---|
| `system-instructions.md` | `~/.claude/CLAUDE.md` (managed block) |
| `skills/` | `~/.claude/skills/` |
| `agents/` | `~/.claude/agents/` |
| `commands/` | `~/.claude/commands/` |

**Codex, Gemini, Cursor, Windsurf, or another agent**

Use the matching entry in `system-instructions.json` under `targets`. If your host is not
listed, use the `workspace` target (`AGENTS.md` plus `skills/`) and keep the managed block
intact.

### Option 3 — copy only what you need

Any directory that contains a `SKILL.md` is a complete skill. Copy the directory and its
sibling `scripts/`, `references/`, and `assets/` folders into your host's skills directory.
Copy agent files into the host's agents directory and command files into its commands
directory.

### Verify what you run

The installer writes to your agent configuration, so inspect it before you grant it write
access. Every tracked file is hashed in `MANIFEST.sha256`; `docs/VERIFY.md` explains how to
check the manifest and what each writable path is used for.

```bash
sha256sum -c MANIFEST.sha256
```

The files worth reading first:

| File | Why it matters |
|---|---|
| `mcp/servers.json` | Server commands, URLs, and placeholders. No live keys. |
| `agents/everyskill-installer.md` | The installer's exact write scope and merge procedure. |
| `system-instructions.json` | Host detection and target paths. |
| `cli/` | Skill manager and helper scripts. |
| `MANIFEST.sha256` | Hash of every tracked file. |

## System instructions

`system-instructions.md` is the source of truth for agent behavior. It covers:

- Environment detection and resource-scaled execution
- Intent-aware skill routing
- Browser and web-access policy
- Open-source-first tool selection
- Loops and autonomous work
- Video and motion-graphics production
- Game-development routing
- WebGL and shader resources
- Security, code-quality, testing, Git, and workflow standards
- Persistent memory and deep rule references

The installer wraps this file in managed markers so it can be updated without touching the
rest of your agent instructions.

## MCP servers

`mcp/servers.json` defines these servers portably:

| Server | Type | Notes |
|---|---|---|
| `sequential-thinking` | local | Structured multi-step reasoning |
| `memory` | local | Persistent knowledge graph |
| `cloudflare-docs` | remote | Cloudflare documentation |
| `semgrep` | remote | Continuous scanning and deep audits |
| `stealth-browser` | local | Optional; stealth browsing and extraction via Obscura on PATH |
| `reverse-engineering` | local | Optional; REA analysis tools via `npx rea-agents` |
| `composio` | remote | Optional; set `COMPOSIO_API_KEY` or complete OAuth |
| `perplexity` | local | Optional; set `PERPLEXITY_API_KEY` in the host environment |
| `magic-mcp` | remote | Optional; set `API_KEY_21ST` in the host environment |

No API keys, tokens, or cookies are stored in this repository. Use environment variables or
the host client's OAuth flow. If a key was ever pasted into a chat or a tracked file, rotate
it before installing.

## Slash commands

The `/` command palette has three sources. EverySkill ships the first as files; the other two
come from the host agent and from the MCP servers you connect.

| Source | Commands | Where it comes from |
|---|---|---|
| EverySkill | `/unslop ui\|text`, `/teachme <topic>` | `commands/ai-slop-removal.md`, `commands/personal-tutoring.md` |
| Host agent | `/init`, `/review`, `/goal`, `/automation` (OpenCode) | Built into the host; not stored in this repository |
| MCP servers | `/cloudflare-docs:workers-prompt-full`, `/rea:investigate_feature`, `/rea:trace_crash`, and every other prompt a server exposes | `mcp/servers.json` (`cloudflare-docs`, `reverse-engineering`) |

An MCP command is the server name plus the prompt name, and it appears only while that server
is connected. Host built-ins differ between agents and are not redefined here: a file in
`commands/` would shadow the host's own implementation instead of extending it.

### Portable copies

`commands/` is the OpenCode and Claude Code format. `prompts/` carries the same two commands
for other harnesses:

| Harness | Copy | Invoke |
|---|---|---|
| Codex CLI | `prompts/codex/*.md` → `~/.codex/prompts/` | `/unslop`, `/teachme` |
| Gemini CLI | `prompts/gemini/*.toml` → `.gemini/commands/` | `/unslop`, `/teachme` |
| Any other harness | `prompts/universal/*.md` → chat or system prompt | paste and send |

The portable files have no frontmatter and use the host's own argument placeholder. If a
harness cannot load skills by name, the prompt tells the agent to read the skill file
directly. `prompts/README.md` lists what cannot be packaged as a file and why.

## Security workflow

EverySkill is built for continuous and pre-launch security work:

1. **While coding:** Semgrep MCP scans changed files and surfaces findings in the agent loop.
2. **Before launch:** run the Cloudflare security-audit skill and the Trail of Bits security
   skills for threat modeling, static analysis, variant analysis, supply-chain review,
   false-positive verification, and language-specific audits.
3. **When a finding is real:** stop feature work, fix the issue, add a regression test, and
   rotate any exposed credential.

## Provenance

EverySkill combines work maintained in-house with skills, plugins, and reference material
built by others. Third-party components retain their upstream licenses and attribution in
their own directories and metadata; the catalog renames and groups them by use for
discovery. Upstream project names appear in provenance and license notes, not in the
installable skill names.

| Source | Contribution | Upstream |
|---|---|---|
| Cloudflare | Deep security-audit workflow | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |
| Trail of Bits | Security review, static and variant analysis, supply chain | [trailofbits/skills](https://github.com/trailofbits/skills) |
| Superpowers | Brainstorming, planning, execution, review workflows | [obra/superpowers](https://github.com/obra/superpowers) |
| Unslop | UI and prose de-slop scanners and guidance | [SalvatoreCampagnese/unslop-skill](https://github.com/SalvatoreCampagnese/unslop-skill) |
| Obscura | Stealth browser skills, rules, and agent | [h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura) |
| REA | Reverse-engineering skills and evidence rules | [morluto/rea](https://github.com/morluto/rea) |
| Remotion | Code-based video production guidance | [remotion-dev/skills](https://github.com/remotion-dev/skills) |
| UI/UX intelligence | Design, accessibility, and interface guidance | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| Agent Skills | Role-based review and testing personas | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) |

`NOTICE.md` carries the full source list, the preserved upstream license files, and the
attribution rules.

If you maintain an upstream project and want attribution or removal adjusted, open an issue
in this repository.

## Repository principles

- **No secrets in the repo.** Environment variables and host OAuth only.
- **No machine lock-in.** Read the host's specs and scale.
- **No dummy rewrites.** Use the real skill, agent, MCP server, or CLI.
- **Smallest change that works.** Prefer deletion and reuse over new abstraction.
- **Verify before done.** Real builds, real tests, real browser evidence.

## License and credits

EverySkill is released under the **MIT License**. You can use, copy, modify, merge,
publish, distribute, sublicense, and sell copies of the packaging, system instructions,
installer, manifest, MCP definitions, and original documentation; see `LICENSE`.

Each bundled skill, plugin, agent, and reference file remains the property of its authors
and is used under its upstream license. Those licenses still apply to their content, and
some are stricter than MIT. Check `NOTICE.md` first, then any `LICENSE` or `NOTICE` file
shipped inside the component directory before redistributing or modifying that component.

**Project members:** DinnuDino (owner), Bhavitha1538 (contributor).

If you maintain an upstream project and believe a component is misattributed or should be
removed, open an issue and it will be handled.

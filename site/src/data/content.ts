export type StageIconName =
  | "compass"
  | "blocks"
  | "bug"
  | "flask"
  | "shield"
  | "layout"
  | "gamepad"
  | "film"
  | "radar"
  | "chip"
  | "loop"
  | "ship"
  | "learn";

export interface Stage {
  id: string;
  icon: StageIconName;
  title: string;
  body: string;
  examples: string[];
  span: 2 | 3 | 6;
}

export const stages: Stage[] = [
  {
    id: "idea",
    icon: "compass",
    title: "Idea & planning",
    body: "Turn a rough request into a spec, a task graph, and a plan you can execute.",
    examples: ["brainstorm-ideas", "spec-driven-development", "planning-and-task-breakdown"],
    span: 3,
  },
  {
    id: "building",
    icon: "blocks",
    title: "Building",
    body: "Framework and language playbooks for the stack already in front of you.",
    examples: ["frontend-patterns", "modern-python", "api-and-interface-design"],
    span: 3,
  },
  {
    id: "debugging",
    icon: "bug",
    title: "Debugging",
    body: "Reproduce, isolate, fix the cause, then prove the regression is gone.",
    examples: ["systematic-debugging", "debugging-and-error-recovery", "minimal-change"],
    span: 2,
  },
  {
    id: "testing",
    icon: "flask",
    title: "Testing",
    body: "Test design past the happy path: properties, mutations, fuzzing, evals.",
    examples: ["test-driven-development", "property-based-testing", "mutation-testing"],
    span: 2,
  },
  {
    id: "security",
    icon: "shield",
    title: "Security",
    body: "Threat model, scan, triage, verify, and close the finding with a regression test.",
    examples: ["security-audit", "semgrep-rule-creator", "vulnerability-triage-brocards"],
    span: 2,
  },
  {
    id: "frontend",
    icon: "layout",
    title: "Frontend",
    body: "Design direction, systems, accessibility, responsive layout, and motion.",
    examples: ["frontend-design", "design-system", "liquid-glass-design"],
    span: 3,
  },
  {
    id: "games",
    icon: "gamepad",
    title: "Games",
    body: "Gameplay, shaders, physics, UI, audio, and export across twelve engines.",
    examples: ["godot-patterns", "game-feel", "game-ui-ux"],
    span: 3,
  },
  {
    id: "video",
    icon: "film",
    title: "Video",
    body: "Brief, storyboard, captions, render settings, and channel-ready cuts.",
    examples: ["video-create", "video-direction", "video-render"],
    span: 2,
  },
  {
    id: "research",
    icon: "radar",
    title: "Research",
    body: "Deep research, OSINT, crawling, extraction, and a knowledge graph you can query.",
    examples: ["deep-research", "market-research", "codebase-knowledge-graph"],
    span: 2,
  },
  {
    id: "reverse",
    icon: "chip",
    title: "Reverse engineering",
    body: "Read the artifact: native, managed, packaged, firmware, or browser.",
    examples: ["reverse-engineer-anything", "entry-point-analyzer", "dwarf-expert"],
    span: 2,
  },
  {
    id: "agents",
    icon: "loop",
    title: "Agent ops",
    body: "Loops, context design, subagents, cost tracking, and harness evals.",
    examples: ["agent-loop-engineering", "context-engineering", "subagent-development"],
    span: 3,
  },
  {
    id: "shipping",
    icon: "ship",
    title: "Shipping",
    body: "Git workflow, worktrees, review, CI/CD, deployment, and release notes.",
    examples: ["git-workflow-and-versioning", "ci-cd-and-automation", "shipping-and-launch"],
    span: 3,
  },
  {
    id: "learning",
    icon: "learn",
    title: "Learning",
    body: "A tutor that writes the study plan and tracks the weak spots that keep returning.",
    examples: ["personal-tutoring", "continuous-learning", "learn-eval"],
    span: 6,
  },
];

export interface WorkspaceTarget {
  id: string;
  name: string;
  short: string;
  scope: string;
  paths: { label: string; value: string }[];
  snippet: string;
  note: string;
}

export const workspaces: WorkspaceTarget[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    short: "Claude",
    scope: "Global",
    paths: [
      { label: "Instructions", value: "~/.claude/CLAUDE.md" },
      { label: "Skills", value: "~/.claude/skills" },
      { label: "Agents", value: "~/.claude/agents" },
      { label: "Commands", value: "~/.claude/commands" },
    ],
    snippet: `{
  "instructions": "~/.claude/CLAUDE.md",
  "skills": "~/.claude/skills",
  "agents": "~/.claude/agents",
  "commands": "~/.claude/commands"
}`,
    note: "The instruction block is merged into CLAUDE.md. Content directories are copied beside it.",
  },
  {
    id: "opencode",
    name: "OpenCode",
    short: "OpenCode",
    scope: "Global",
    paths: [
      { label: "Instructions", value: "~/.config/opencode/AGENTS.md" },
      { label: "Skills", value: "~/.config/opencode/skills" },
      { label: "Agents", value: "~/.config/opencode/agents" },
      { label: "Commands", value: "~/.config/opencode/commands" },
      { label: "Rules", value: "~/.config/opencode/rules" },
    ],
    snippet: `{
  "instructions": "~/.config/opencode/AGENTS.md",
  "skills": "~/.config/opencode/skills",
  "agents": "~/.config/opencode/agents",
  "commands": "~/.config/opencode/commands",
  "rules": "~/.config/opencode/rules"
}`,
    note: "OpenCode also receives the deep rule references, loaded on demand by the instructions.",
  },
  {
    id: "cursor",
    name: "Cursor",
    short: "Cursor",
    scope: "Workspace",
    paths: [
      { label: "Rule", value: ".cursor/rules/everyskill.mdc" },
      { label: "Skills", value: ".cursor/skills" },
    ],
    snippet: `{
  "instructions": ".cursor/rules/everyskill.mdc",
  "skills": ".cursor/skills"
}`,
    note: "The managed block is written as a Cursor rule file at the workspace root.",
  },
  {
    id: "windsurf",
    name: "Windsurf",
    short: "Windsurf",
    scope: "Workspace",
    paths: [
      { label: "Rule", value: ".windsurf/rules/everyskill.md" },
      { label: "Skills", value: ".windsurf/skills" },
    ],
    snippet: `{
  "instructions": ".windsurf/rules/everyskill.md",
  "skills": ".windsurf/skills"
}`,
    note: "The same managed block, written to Windsurf's workspace rule directory.",
  },
  {
    id: "codex",
    name: "Codex",
    short: "Codex",
    scope: "Global",
    paths: [
      { label: "Instructions", value: "~/.codex/AGENTS.md" },
      { label: "Skills", value: "~/.codex/skills" },
    ],
    snippet: `{
  "instructions": "~/.codex/AGENTS.md",
  "skills": "~/.codex/skills"
}`,
    note: "Codex receives the instruction block and the skill catalog; agents and commands stay out of the way.",
  },
];

export const otherHosts = [
  { name: "Gemini", path: "~/.gemini/GEMINI.md" },
  { name: "Any AGENTS.md workspace", path: "AGENTS.md" },
];

export const upstreams = [
  {
    name: "Cloudflare",
    project: "security-audit-skill",
    note: "Perimeter audits and the security review workflow.",
    url: "https://github.com/cloudflare/security-audit-skill",
  },
  {
    name: "Trail of Bits",
    project: "skills",
    note: "Threat modelling, variant analysis, and supply-chain review.",
    url: "https://github.com/trailofbits/skills",
  },
  {
    name: "Superpowers",
    project: "obra/superpowers",
    note: "Planning, execution, and agent workflow patterns.",
    url: "https://github.com/obra/superpowers",
  },
  {
    name: "Unslop",
    project: "unslop-skill",
    note: "A working method for removing generic UI and prose.",
    url: "https://github.com/SalvatoreCampagnese/unslop-skill",
  },
  {
    name: "Obscura",
    project: "obscura",
    note: "Stealth browsing, extraction, and page capture.",
    url: "https://github.com/h4ckf0r0day/obscura",
  },
  {
    name: "REA",
    project: "rea",
    note: "Reverse engineering with evidence and coverage.",
    url: "https://github.com/morluto/rea",
  },
  {
    name: "Remotion",
    project: "skills",
    note: "Programmatic video, captions, and render pipelines.",
    url: "https://github.com/remotion-dev/skills",
  },
  {
    name: "UI/UX Pro Max",
    project: "ui-ux-pro-max-skill",
    note: "Interface patterns, palettes, and UX rules.",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
  },
  {
    name: "Agent Skills",
    project: "addyosmani/agent-skills",
    note: "A broad base of engineering workflows.",
    url: "https://github.com/addyosmani/agent-skills",
  },
];

export const installPrompt =
  "Clone https://github.com/DinnuDino/EverySkill.git first. Then read system-instructions.json and agents/everyskill-installer.md from the EverySkill repo. Install EverySkill into this workspace. Merge the managed instruction block, copy the catalog, and register the MCP servers.";

export const cloneCommand = "git clone https://github.com/DinnuDino/EverySkill.git";

export const COPY = {
  repo: "https://github.com/DinnuDino/EverySkill",
  install: "https://github.com/DinnuDino/EverySkill#install",
  readme: "https://github.com/DinnuDino/EverySkill/blob/main/README.md",
  notice: "https://github.com/DinnuDino/EverySkill/blob/main/NOTICE.md",
  license: "https://github.com/DinnuDino/EverySkill/blob/main/LICENSE",
  verify: "https://github.com/DinnuDino/EverySkill/blob/main/docs/VERIFY.md",
};

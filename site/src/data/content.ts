// GRAPHIFY-INDEX | Total Lines: 557
// - type StageIconName (L12-L16)
// - interface Stage (L28-L36)
// - const stages[] (L37-L166)
// - interface WorkspaceTarget (L168-L176)
// - const workspaces[] (L178-L265)
// - const otherHosts[] (L266-L269)
// - const upstreams[] (L271-L484)
// - const installPrompt (L508-L509)
// - const cloneCommand (L510-L510)
// - const COPY (L511-L517)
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
  | "learn"
  | "craft";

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
    id: "craft",
    icon: "craft",
    title: "Craft anything",
    body: "Build whatever you imagine â€” prototypes, tools, mods, and one-off creations across any stack.",
    examples: ["rapid-prototyping", "cli-tools", "browser-extensions"],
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
    id: "rust",
    icon: "craft",
    title: "Rust Anything",
    body: "Build anything in Rust â€” prototypes, CLI tools, and one-off creations.",
    examples: ["cli-tools", "system-utilities", "small-services"],
    span: 3,
  },
  {
    id: "unslop",
    icon: "craft",
    title: "Unslop Anything",
    body: "Remove AI slop from anything â€” UI, prose, and generated output.",
    examples: ["detect-ui", "detect-text", "audit-render"],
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
  {
    name: "Artemis",
    project: "google/artemis",
    note: "Google's Artemis benchmarking framework.",
    url: "https://github.com/google/artemis",
  },
  {
    name: "Voicebox",
    project: "jamiepine/voicebox",
    note: "Voicebox: text-to-speech and voice AI.",
    url: "https://github.com/jamiepine/voicebox",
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
  {
    name: "Artemis",
    project: "google/artemis",
    note: "Google's Artemis benchmarking framework.",
    url: "https://github.com/google/artemis",
  },
  {
    name: "Voicebox",
    project: "jamiepine/voicebox",
    note: "Voice cloning and text-to-speech AI application.",
    url: "https://github.com/jamiepine/voicebox",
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
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill\",
  },
  {
    name: "Agent Skills",
    project: "addyosmani/agent-skills",
    note: "A broad base of engineering workflows.",
    url: "https://github.com/addyosmani/agent-skills",
  },
  {
    name: "Claude Skills",
    project: "github/topics/claude-skills",
    note: "Community topic for Claude Code skills.",
    url: "https://github.com/topics/claude-skills",
  },
  {
    name: "Craft Anything",
    project: "storytold/craft-anything",
    note: "Build whatever you imagine — prototypes, tools, mods, and one-off creations across any stack.",
    url: "https://github.com/storytold/craft-anything",
  },
  {
    name: "Rust Anything",
    project: "erkamyaman/rust-anything",
    note: "Build anything in Rust — prototypes, CLI tools, and one-off creations.",
    url: "https://github.com/erkamyaman/rust-anything",
  },
  {
    name: "Unslop Anything",
    project: "erkamyaman/unslop-anything",
    note: "Remove AI slop from anything — UI, prose, and generated output.",
    url: "https://github.com/erkamyaman/unslop-anything",
  },
  {
    name: "Most Popular AI Coding Skills",
    project: "dev.to/aws/the-most-popular-ai-coding-skills-right-now-4183",
    note: "AWS roundup of the most popular AI coding skills right now.",
    url: "https://dev.to/aws/the-most-popular-ai-coding-skills-right-now-4183",
  },
  {
    name: "AI Agents Topic",
    project: "github/topics/ai-agents",
    note: "GitHub topic page for AI agent projects.",
    url: "https://github.com/topics/ai-agents",
  },
  {
    name: "Archify",
    project: "tt-a1i/archify",
    note: "AI coding agent framework.",
    url: "https://github.com/tt-a1i/archify",
  },
  {
    name: "10 AI DevTools",
    project: "kdnuggets.com/10-ai-devtools",
    note: "KDnuggets list of AI dev tools worth discovering earlier.",
    url: "https://www.kdnuggets.com/10-ai-devtools-youll-wish-you-discovered-earlier",
  },
  {
    name: "Perplexity MCP",
    project: "perplexityai/modelcontextprotocol",
    note: "Perplexity's Model Context Protocol implementation.",
    url: "https://github.com/perplexityai/modelcontextprotocol",
  },
  {
    name: "Aceternity UI MCP",
    project: "rudra016/aceternityui-mcp",
    note: "Aceternity UI components as MCP tools.",
    url: "https://github.com/rudra016/aceternityui-mcp",
  },
  {
    name: "Codrops",
    project: "github/codrops",
    note: "Web design and animation articles, snippets, and playground.",
    url: "https://github.com/codrops",
  },
  {
    name: "GSAP Skills",
    project: "greensock/gsap-skills",
    note: "GreenSock Animation Platform skills and plugins.",
    url: "https://github.com/greensock/gsap-skills",
  },
  {
    name: "Aceternity",
    project: "github/aceternity",
    note: "Next.js UI component library by Aceternity UI.",
    url: "https://github.com/aceternity",
  },
  {
    name: "React Bits",
    project: "DavidHDev/react-bits",
    note: "Kinetic typography, split-text reveals, interactive cursors, JS/CSS/WebGL backgrounds.",
    url: "https://github.com/DavidHDev/react-bits",
  },
  {
    name: "Magic UI MCP",
    project: "magicuidesign/mcp",
    note: "SaaS polish, marquees, blur-fade reveals, animated beams/orbits.",
    url: "https://github.com/magicuidesign/mcp",
  },
  {
    name: "Motion Primitives",
    project: "ibelick/motion-primitives",
    note: "Subtle micro-interactions, morphing dialogs, accordions, spring UI states.",
    url: "https://github.com/ibelick/motion-primitives",
  },
  {
    name: "Magic MCP",
    project: "21st-dev/magic-mcp",
    note: "Magic UI design system as MCP server.",
    url: "https://github.com/21st-dev/magic-mcp",
  },
  {
    name: "Motion.dev",
    project: "motion.dev",
    note: "Framer Motion animation library documentation.",
    url: "https://motion.dev/",
  },
  {
    name: "DavidHDev",
    project: "github/DavidHDev",
    note: "David Heffernan's GitHub profile — React Bits and more.",
    url: "https://github.com/DavidHDev",
  },
  {
    name: "Impeccable",
    project: "pbakaus/impeccable",
    note: "Anti-slop UI audits and design polish.",
    url: "https://github.com/pbakaus/impeccable",
  },
  {
    name: "Stitch Skills",
    project: "google-labs-code/stitch-skills",
    note: "Google Stitch screen layout ideation and typography scale skills.",
    url: "https://github.com/google-labs-code/stitch-skills",
  },
  {
    name: "Andrej Karpathy Skills\",
    project: "forrestchang/andrej-karpathy-skills",
    note: "Andrej Karpathy's AI/LLM skills and demos.",
    url: "https://github.com/forrestchang/andrej-karpathy-skills",
  },
  {
    name: "Agent Reach\",
    project: "Panniantong/agent-reach",
    note: "Agent reach and discovery tooling.",
    url: "https://github.com/Panniantong/agent-reach",
  },
  {
    name: "Harness2\",
    project: "google-research/harness2",
    note: "Google Research's harness2 evaluation framework.",
    url: "https://github.com/google-research/harness2",
  },
  {
    name: "Agent Desktop\",
    project: "vercel-labs/agent-desktop",
    note: "Vercel Labs' agent desktop environment.",
    url: "https://github.com/vercel-labs/agent-desktop",
  },
  {
    name: "HyperFrames\",
    project: "heygen-com/hyperframes",
    note: "HeyGen's HyperFrames AI video platform.",
    url: "https://github.com/heygen-com/hyperframes",
  },
  {
    name: "Remotion Skills\",
    project: "remotion-dev/skills",
    note: "Remotion programmatic video skills.",
    url: "https://github.com/remotion-dev/skills",
  },
  {
    name: "GSAP Skills\",
    project: "greensock/gsap-skills",
    note: "GreenSock Animation Platform skills and plugins.",
    url: "https://github.com/greensock/gsap-skills",
  },
  {
    name: "Motion Design Skill\",
    project: "LottieFiles/motion-design-skill",
    note: "LottieFiles motion design skill.",
    url: "https://github.com/LottieFiles/motion-design-skill",
  },
  {
    name: "MCP for Blender\",
    project: "ahujasid/mcp-for-blender",
    note: "MCP server for Blender integration.",
    url: "https://github.com/ahujasid/mcp-for-blender",
  },
  {
    name: "Artemis\",
    project: "google/artemis",
    note: "Google's Artemis benchmarking framework.",
    url: "https://github.com/google/artemis",
  },
  {
    name: "Voicebox",
    project: "jamiepine/voicebox",
    note: "Voice cloning and text-to-speech AI application.",
    url: "https://github.com/jamiepine/voicebox",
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

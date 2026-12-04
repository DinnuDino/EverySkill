import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const siteRoot = resolve(import.meta.dirname, "..");
const repoRoot = resolve(siteRoot, "..");
const skillsRoot = join(repoRoot, "skills");
const agentsRoot = join(repoRoot, "agents");
const rulesRoot = join(repoRoot, "rules");
const commandsRoot = join(repoRoot, "commands");

const COLLECTIONS = {
  engineering: "Engineering",
  security: "Security",
  testing: "Testing",
  media: "Media & games",
  research: "Research",
  workflow: "Workflow",
};

const SECURITY = new Set([
  "agentic-actions-auditor",
  "audit-context-building",
  "audit-graph-augmentation",
  "behavioral-profile-analysis",
  "building-secure-contracts",
  "burpsuite-project-parser",
  "constant-time-analysis",
  "cvss-scoring",
  "differential-review",
  "false-positive-check",
  "firebase-apk-scanner",
  "insecure-defaults",
  "memory-zeroization-audit",
  "security-audit",
  "security-guidance",
  "semgrep-rule-creator",
  "semgrep-rule-variant-creator",
  "sharp-edges",
  "static-analysis",
  "supply-chain-risk-auditor",
  "variant-analysis",
  "vulnerability-triage-brocards",
  "yara-authoring",
]);

const TESTING = new Set([
  "completion-verification",
  "mutation-testing",
  "post-patch-validation",
  "property-based-testing",
  "regression-hunt",
  "rust-tdd",
  "spec-to-code-compliance",
  "test-driven-development",
  "testing-handbook",
]);

const MEDIA = new Set([
  "animation-cloning",
  "frontend-design",
  "ui-ux-design",
  "game-development",
  "game-development-router",
]);

const RESEARCH = new Set([
  "codebase-knowledge-graph",
  "dwarf-expert",
  "entry-point-analyzer",
  "reverse-engineering",
  "stealth-browser",
]);

const ENGINEERING = new Set([
  "c-code-review",
  "cli-wrapper-builder",
  "code-improver",
  "devcontainer-setup",
  "engineering-archive",
  "engineering-core",
  "minimal-change",
  "modern-cpp",
  "modern-python",
  "patching-bugs",
]);

function collectionFor(group) {
  if (SECURITY.has(group)) return "security";
  if (TESTING.has(group)) return "testing";
  if (MEDIA.has(group) || group.startsWith("video-")) return "media";
  if (RESEARCH.has(group)) return "research";
  if (ENGINEERING.has(group)) return "engineering";
  return "workflow";
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.isFile() && entry.name === "SKILL.md") out.push(full);
  }
  return out;
}

function walkAll(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkAll(full, out);
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!pair) continue;
    let value = pair[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[pair[1]] = value;
  }
  return data;
}

const DISPLAY = {
  "ai-slop-removal": "AI slop removal",
  "c-code-review": "C code review",
  "cli-wrapper-builder": "CLI wrapper builder",
  "cvss-scoring": "CVSS scoring",
  "gh-cli": "GitHub CLI",
  "modern-cpp": "Modern C++",
  "modern-python": "Modern Python",
  "rust-tdd": "Rust TDD",
  "ui-ux-design": "UI/UX design",
  "yara-authoring": "YARA authoring",
  "ai": "AI",
  "2d": "2D",
  "3d": "3D",
  "fps": "FPS",
  "rpg": "RPG",
  "npc": "NPC",
  "hud": "HUD",
  "rts": "RTS",
  "mmo": "MMO",
  "vr": "VR",
  "ar": "AR",
  "ci": "CI",
  "cd": "CD",
  "db": "DB",
  "orm": "ORM",
  "sdk": "SDK",
  "gpu": "GPU",
  "cpu": "CPU",
  "ram": "RAM",
  "os": "OS",
  "url": "URL",
  "dom": "DOM",
  "npm": "npm",
  "aws": "AWS",
  "gcp": "GCP",
  "azure": "Azure",
  "k8s": "K8s",
  "rag": "RAG",
  "sse": "SSE",
  "a11y": "A11y",
  "mcp": "MCP",
  "api": "API",
  "cli": "CLI",
  "css": "CSS",
  "html": "HTML",
  "http": "HTTP",
  "json": "JSON",
  "llm": "LLM",
  "pdf": "PDF",
  "sql": "SQL",
  "svg": "SVG",
  "tdd": "TDD",
  "ui": "UI",
  "ux": "UX",
  "yaml": "YAML",
  "ast": "AST",
  "cwe": "CWE",
  "owasp": "OWASP",
  "xss": "XSS",
  "csrf": "CSRF",
  "ssrf": "SSRF",
  "jwt": "JWT",
  "oauth": "OAuth",
  "wasm": "WASM",
  "nextjs": "Next.js",
  "godot": "Godot",
  "unity": "Unity",
  "unreal": "Unreal",
  "threejs": "three.js",
  "remotion": "Remotion",
  "github": "GitHub",
  "git": "Git",
  "react": "React",
  "vue": "Vue",
  "nuxt": "Nuxt",
  "django": "Django",
  "fastapi": "FastAPI",
  "nestjs": "NestJS",
  "postgres": "Postgres",
  "mysql": "MySQL",
  "redis": "Redis",
  "clickhouse": "ClickHouse",
  "docker": "Docker",
  "kubernetes": "Kubernetes",
  "terraform": "Terraform",
  "python": "Python",
  "typescript": "TypeScript",
  "javascript": "JavaScript",
  "rust": "Rust",
  "java": "Java",
  "kotlin": "Kotlin",
  "swift": "Swift",
  "flutter": "Flutter",
  "dart": "Dart",
  "ruby": "Ruby",
  "rails": "Rails",
  "php": "PHP",
  "laravel": "Laravel",
  "perl": "Perl",
  "csharp": "C#",
  "cpp": "C++",
  "go": "Go",
  "golang": "Go",
  "android": "Android",
  "ios": "iOS",
  "macos": "macOS",
  "linux": "Linux",
  "windows": "Windows",
};

function title(value) {
  return value
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => DISPLAY[part.toLowerCase()] ?? part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function groupTitle(group) {
  return DISPLAY[group] ?? title(group);
}

const WALK = walk(skillsRoot).sort();
const skills = WALK.map((file) => {
  const relativePath = relative(skillsRoot, file).split(sep);
  const group = relativePath[0];
  const dir = relativePath[relativePath.length - 2];
  const meta = frontmatter(readFileSync(file, "utf8"));
  return {
    name: meta.name || dir,
    title: title(meta.name || dir),
    description: meta.description || "",
    group,
    groupTitle: groupTitle(group),
    collection: collectionFor(group),
    path: `skills/${relativePath.join("/")}`,
  };
});

const groupMap = new Map();
for (const skill of skills) {
  const existing = groupMap.get(skill.group);
  if (existing) existing.count += 1;
  else groupMap.set(skill.group, { name: skill.group, title: skill.groupTitle, count: 1, collection: skill.collection });
}
const groups = [...groupMap.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));

for (const plugin of ["git-cleanup", "insecure-defaults", "security-guidance"]) {
  if (groupMap.has(plugin)) continue;
  const collection = plugin === "git-cleanup" ? "workflow" : "security";
  groups.push({ name: plugin, title: groupTitle(plugin), count: 0, collection, plugin: true });
}
groups.sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));

const agents = readdirSync(agentsRoot)
  .filter((name) => name.endsWith(".md"))
  .sort()
  .map((name) => {
    const slug = name.replace(/\.md$/, "");
    const meta = frontmatter(readFileSync(join(agentsRoot, name), "utf8"));
    let category = "operate";
    if (slug.endsWith("-reviewer")) category = "review";
    else if (slug.includes("build-resolver") || slug.endsWith("app-resolver")) category = "resolve";
    else if (slug.includes("architect")) category = "architect";
    else if (slug.startsWith("persona-")) category = "personas";
    else if (slug === "everyskill-installer" || slug === "web-collector") category = "core";
    return {
      slug,
      title: title(slug.replace(/^eng-/, "").replace(/^persona-/, "").replace(/^as-/, "")),
      description: meta.description || "",
      category,
    };
  });

const mcp = JSON.parse(readFileSync(join(repoRoot, "mcp", "servers.json"), "utf8"));
const mcpServers = Object.entries(mcp.mcpServers ?? mcp.servers ?? {}).map(([name, value]) => ({
  name,
  title: title(name),
  type: value.type ?? (value.url ? "remote" : "local"),
  detail: Array.isArray(value.command) ? value.command.join(" ") : value.url || "",
  notes: value.notes || "",
  optional: Boolean(value.optional),
}));

const ruleFiles = walkAll(rulesRoot)
  .sort()
  .map((file) => {
    const rel = relative(rulesRoot, file).split(sep);
    const filename = rel[rel.length - 1].replace(/\.md$/, "");
    const area = rel[0] === "reference" && rel.length > 2 ? rel[1] : rel[0];
    return {
      path: `rules/${rel.join("/")}`,
      title: title(filename),
      area: title(area),
    };
  });

const countFiles = (dir) => {
  if (!existsSync(dir)) return 0;
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) total += countFiles(join(dir, entry.name));
    else if (entry.isFile()) total += 1;
  }
  return total;
};

const catalog = {
  stats: {
    skills: skills.length,
    groups: groups.length,
    agents: agents.length,
    rules: ruleFiles.length,
    commands: countFiles(commandsRoot),
    mcp: mcpServers.length,
    hosts: 7,
  },
  collections: Object.entries(COLLECTIONS).map(([id, label]) => ({
    id,
    label,
    count: skills.filter((skill) => skill.collection === id).length,
    groups: groups.filter((group) => group.collection === id).length,
  })),
  groups,
  skills,
  agents,
  ruleFiles,
  agentCategories: [
    { id: "review", label: "Review", note: "Code, security, databases, frameworks, accessibility." },
    { id: "resolve", label: "Resolve", note: "Build and compile failures across twelve toolchains." },
    { id: "architect", label: "Architect", note: "System, code, network, accessibility, homelab." },
    { id: "operate", label: "Operate", note: "Planning, docs, evals, releases, performance, SEO." },
    { id: "personas", label: "Personas", note: "Standalone reviewer roles for focused passes." },
    { id: "core", label: "Core", note: "The installer and the read-only web collector." },
  ],
  mcpServers,
};

const outDir = join(siteRoot, "src", "data");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
console.log(
  `catalog: ${catalog.stats.skills} skills, ${catalog.stats.groups} groups, ${catalog.stats.agents} agents, ${catalog.stats.rules} rules, ${catalog.stats.mcp} MCP servers`
);
console.log(catalog.collections.map((c) => `${c.id}=${c.count}`).join(" "));

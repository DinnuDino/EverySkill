export type CollectionId =
  | "engineering"
  | "security"
  | "testing"
  | "media"
  | "research"
  | "workflow";

export interface Skill {
  name: string;
  title: string;
  description: string;
  group: string;
  groupTitle: string;
  collection: CollectionId;
  path: string;
}

export interface Group {
  name: string;
  title: string;
  count: number;
  collection: CollectionId;
  plugin?: boolean;
}

export interface Agent {
  slug: string;
  title: string;
  description: string;
  category: "review" | "resolve" | "architect" | "operate" | "personas" | "core";
}

export interface AgentCategory {
  id: Agent["category"];
  label: string;
  note: string;
}

export interface Collection {
  id: CollectionId;
  label: string;
  count: number;
  groups: number;
}

export interface McpServer {
  name: string;
  title: string;
  type: "local" | "remote";
  detail: string;
  notes: string;
  optional: boolean;
}

export interface RuleFile {
  path: string;
  title: string;
  area: string;
}

export interface Catalog {
  stats: {
    skills: number;
    groups: number;
    agents: number;
    rules: number;
    commands: number;
    mcp: number;
    hosts: number;
  };
  collections: Collection[];
  groups: Group[];
  skills: Skill[];
  agents: Agent[];
  ruleFiles: RuleFile[];
  agentCategories: AgentCategory[];
  mcpServers: McpServer[];
}

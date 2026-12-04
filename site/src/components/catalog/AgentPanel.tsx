import { useMemo, useState } from "react";
import catalog from "../../data/catalog.json";
import type { Agent, Catalog } from "../../data/types";
import { ExternalIcon } from "../Icons";
import { COPY } from "../../data/content";
import { EmptyState, PanelStatus, SearchField } from "./CatalogUI";

const data = catalog as Catalog;

export function AgentPanel() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | Agent["category"]>("all");

  const counts = useMemo(() => {
    const map = new Map<Agent["category"], number>();
    for (const agent of data.agents) map.set(agent.category, (map.get(agent.category) ?? 0) + 1);
    return map;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase().replace(/[-_]/g, " ");
    return data.agents.filter((agent) => {
      if (category !== "all" && agent.category !== category) return false;
      if (!needle) return true;
      return `${agent.title} ${agent.slug} ${agent.description}`
        .toLowerCase()
        .replace(/[-_]/g, " ")
        .includes(needle);
    });
  }, [category, query]);

  return (
    <div className="agent-panel">
      <div className="catalog-toolbar">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search 79 agents: reviewer, build, architect"
          label="Search agents"
        />
      </div>

      <div className="category-chips" role="group" aria-label="Filter agents by category">
        <button
          type="button"
          aria-pressed={category === "all"}
          className={category === "all" ? "is-active" : undefined}
          onClick={() => setCategory("all")}
        >
          All <b>{data.agents.length}</b>
        </button>
        {data.agentCategories.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={category === item.id}
            className={category === item.id ? "is-active" : undefined}
            onClick={() => setCategory(item.id)}
          >
            {item.label}
            <b>{counts.get(item.id) ?? 0}</b>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          query={query || "this category"}
          suggestions={["reviewer", "build", "architect", "security", "flutter"]}
          onSuggestion={(value) => {
            setQuery(value);
            setCategory("all");
          }}
          onReset={() => {
            setQuery("");
            setCategory("all");
          }}
        />
      ) : (
        <div className="catalog-scroll agent-grid">
          {filtered.map((agent) => (
            <article className="agent-card" key={agent.slug}>
              <div className="agent-card-top">
                <h3>{agent.title}</h3>
                <a
                  href={`${COPY.repo}/blob/main/agents/${agent.slug}.md`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${agent.title} agent definition`}
                >
                  <ExternalIcon />
                </a>
              </div>
              <code>{agent.slug}</code>
              <p>{agent.description || "A focused agent definition."}</p>
            </article>
          ))}
        </div>
      )}

      <PanelStatus
        left={`${filtered.length} of ${data.stats.agents} agents`}
        right={category === "all" ? "six categories" : data.agentCategories.find((item) => item.id === category)?.label}
      />
    </div>
  );
}

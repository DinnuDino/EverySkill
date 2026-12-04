import { useMemo, useState } from "react";
import catalog from "../../data/catalog.json";
import type { Catalog } from "../../data/types";
import { COPY } from "../../data/content";
import { ExternalIcon } from "../Icons";
import { EmptyState, PanelStatus, SearchField } from "./CatalogUI";

const data = catalog as Catalog;

const areas = [
  { id: "all", label: "All", count: data.ruleFiles.length },
  { id: "Engineering", label: "Engineering", count: data.ruleFiles.filter((rule) => rule.area === "Engineering").length },
  { id: "Reference", label: "Reference", count: data.ruleFiles.filter((rule) => rule.area === "Reference").length },
];

export function RulePanel() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase().replace(/[-_]/g, " ");
    return data.ruleFiles.filter((rule) => {
      if (area !== "all" && rule.area !== area) return false;
      if (!needle) return true;
      return `${rule.title} ${rule.path} ${rule.area}`
        .toLowerCase()
        .replace(/[-_]/g, " ")
        .includes(needle);
    });
  }, [area, query]);

  return (
    <div className="rule-panel">
      <div className="catalog-toolbar">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search 126 rule files: security, testing, git"
          label="Search rule files"
        />
      </div>

      <div className="category-chips" role="group" aria-label="Filter rule files by area">
        {areas.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={area === item.id}
            className={area === item.id ? "is-active" : undefined}
            onClick={() => setArea(item.id)}
          >
            {item.label}
            <b>{item.count}</b>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          query={query || "this area"}
          suggestions={["security", "testing", "git", "performance", "hooks"]}
          onSuggestion={(value) => {
            setQuery(value);
            setArea("all");
          }}
          onReset={() => {
            setQuery("");
            setArea("all");
          }}
        />
      ) : (
        <div className="catalog-scroll rule-list">
          {filtered.map((rule) => (
            <a
              className="rule-row"
              key={rule.path}
              href={`${COPY.repo}/blob/main/${rule.path}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="rule-area">{rule.area}</span>
              <span className="rule-title">{rule.title}</span>
              <code>{rule.path}</code>
              <ExternalIcon />
            </a>
          ))}
        </div>
      )}

      <PanelStatus
        left={`${filtered.length} of ${data.stats.rules} rule files`}
        right={area === "all" ? "two areas" : area}
      />
    </div>
  );
}

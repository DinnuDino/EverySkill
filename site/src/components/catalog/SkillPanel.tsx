import { useDeferredValue, useMemo, useState } from "react";
import catalog from "../../data/catalog.json";
import type { Catalog, CollectionId, Skill } from "../../data/types";
import { COPY } from "../../data/content";
import {
  ChevronLeft,
  ChevronRight,
  ExternalIcon,
  GridIcon,
  ListIcon,
  PlusIcon,
} from "../Icons";
import { CollectionChips, EmptyState, PanelStatus, SearchField } from "./CatalogUI";

const data = catalog as Catalog;
const order: CollectionId[] = ["engineering", "security", "testing", "media", "research", "workflow"];

const collectionLabels: Record<CollectionId, string> = {
  engineering: "Engineering",
  security: "Security",
  testing: "Testing",
  media: "Media & games",
  research: "Research",
  workflow: "Workflow",
};

const skillsByGroup = new Map<string, Skill[]>();
for (const skill of data.skills) {
  const list = skillsByGroup.get(skill.group) ?? [];
  list.push(skill);
  skillsByGroup.set(skill.group, list);
}
for (const list of skillsByGroup.values()) list.sort((a, b) => a.title.localeCompare(b.title));

const sortedSkills = [...data.skills].sort(
  (a, b) => order.indexOf(a.collection) - order.indexOf(b.collection) || a.title.localeCompare(b.title)
);

export function SkillPanel() {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState<"all" | CollectionId>("all");
  const [view, setView] = useState<"map" | "list">("map");
  const [selectedPath, setSelectedPath] = useState(
    data.skills.find((skill) => skill.name === "security-audit")?.path ?? data.skills[0].path
  );
  const deferred = useDeferredValue(query);

  const filtered = useMemo(() => {
    const needle = deferred.trim().toLowerCase().replace(/[-_]/g, " ");
    return sortedSkills.filter((skill) => {
      if (collection !== "all" && skill.collection !== collection) return false;
      if (!needle) return true;
      return `${skill.title} ${skill.name} ${skill.groupTitle} ${skill.description}`
        .toLowerCase()
        .replace(/[-_]/g, " ")
        .includes(needle);
    });
  }, [collection, deferred]);

  const groups = useMemo(
    () => data.groups.filter((group) => collection === "all" || group.collection === collection),
    [collection]
  );

  const selected = filtered.find((skill) => skill.path === selectedPath) ?? filtered[0] ?? null;
  const selectedIndex = selected ? filtered.findIndex((skill) => skill.path === selected.path) : -1;

  const step = (direction: -1 | 1) => {
    if (!filtered.length) return;
    const next = (selectedIndex + direction + filtered.length) % filtered.length;
    setSelectedPath(filtered[next].path);
  };

  const reset = () => {
    setQuery("");
    setCollection("all");
    setSelectedPath(data.skills[0].path);
  };

  return (
    <div className="skill-panel">
      <div className="catalog-toolbar">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search 708 skills: migration, Godot, YARA"
          label="Search skills"
        />
        <div className="view-toggle" role="group" aria-label="Skill view">
          <button
            type="button"
            aria-pressed={view === "map"}
            className={view === "map" ? "is-active" : undefined}
            onClick={() => setView("map")}
          >
            <GridIcon />
            Map
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            className={view === "list" ? "is-active" : undefined}
            onClick={() => setView("list")}
          >
            <ListIcon />
            Index
          </button>
        </div>
      </div>

      <CollectionChips
        collections={data.collections}
        active={collection}
        onChange={(value) => {
          setCollection(value);
          setSelectedPath(data.skills[0].path);
        }}
      />

      {filtered.length === 0 ? (
        <EmptyState
          query={query || "this collection"}
          suggestions={["security", "godot", "migration", "video", "tutor"]}
          onSuggestion={(value) => {
            setQuery(value);
            setCollection("all");
          }}
          onReset={reset}
        />
      ) : view === "map" ? (
        <div className="skill-map-layout">
          <div className="skill-map-pane">
            <div className="skill-map-top">
              <span>
                {filtered.length === data.skills.length
                  ? `${data.skills.length} nodes`
                  : `${filtered.length} matching nodes`}
              </span>
              <span>{collection === "all" ? "six collections" : collectionLabels[collection]}</span>
            </div>
            <div className="skill-map" aria-hidden="true">
              {filtered.map((skill, index) => (
                <span
                  key={skill.path}
                  className={`skill-node node-${skill.collection}${
                    selected?.path === skill.path ? " is-selected" : ""
                  }`}
                  style={{ animationDelay: `${(index % 54) * 5}ms` }}
                  title={skill.title}
                  onMouseEnter={() => setSelectedPath(skill.path)}
                  onClick={() => setSelectedPath(skill.path)}
                />
              ))}
            </div>
            <div className="skill-map-legend">
              <span>
                <i className="chip-dot chip-dot-engineering" /> Engineering
              </span>
              <span>
                <i className="chip-dot chip-dot-security" /> Security
              </span>
              <span>
                <i className="chip-dot chip-dot-testing" /> Testing
              </span>
              <span>
                <i className="chip-dot chip-dot-media" /> Media & games
              </span>
              <span>
                <i className="chip-dot chip-dot-research" /> Research
              </span>
              <span>
                <i className="chip-dot chip-dot-workflow" /> Workflow
              </span>
            </div>
          </div>

          {selected && (
            <aside className="skill-inspector" aria-live="polite">
              <div className="inspector-top">
                <span>
                  <i className={`chip-dot chip-dot-${selected.collection}`} />
                  {collectionLabels[selected.collection]}
                </span>
                <span>
                  {String(selectedIndex + 1).padStart(3, "0")} / {filtered.length}
                </span>
              </div>
              <h3>{selected.title}</h3>
              <p>{selected.description || "A skill in this collection."}</p>
              <dl className="inspector-meta">
                <div>
                  <dt>Group</dt>
                  <dd>{selected.groupTitle}</dd>
                </div>
                <div>
                  <dt>Path</dt>
                  <dd>
                    <code>{selected.path}</code>
                  </dd>
                </div>
              </dl>
              <div className="inspector-actions">
                <button type="button" onClick={() => step(-1)} aria-label="Previous skill">
                  <ChevronLeft />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next skill">
                  <ChevronRight />
                </button>
                <a
                  href={`${COPY.repo}/blob/main/${selected.path}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open skill
                  <ExternalIcon />
                </a>
              </div>
              {query && (
                <button type="button" className="inspector-list-link" onClick={() => setView("list")}>
                  See all {filtered.length} matches in the index
                </button>
              )}
            </aside>
          )}
        </div>
      ) : query ? (
        <div className="catalog-scroll skill-results">
          {filtered.map((skill) => (
            <details className="skill-result" key={skill.path}>
              <summary>
                <span className="result-swatch" aria-hidden="true">
                  <i className={`chip-dot chip-dot-${skill.collection}`} />
                </span>
                <span className="result-title">{skill.title}</span>
                <span className="result-group">{skill.groupTitle}</span>
                <span className="result-open" aria-hidden="true">
                  <PlusIcon />
                </span>
              </summary>
              <div className="result-body">
                <p>{skill.description || "A skill in this collection."}</p>
                <div className="result-foot">
                  <code>{skill.path}</code>
                  <a href={`${COPY.repo}/blob/main/${skill.path}`} target="_blank" rel="noreferrer">
                    Open
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="catalog-scroll group-index">
          {groups.map((group) => {
            const skills = skillsByGroup.get(group.name) ?? [];
            return (
              <details className="group-item" key={group.name}>
                <summary>
                  <i className={`chip-dot chip-dot-${group.collection}`} aria-hidden="true" />
                  <span className="group-title">{group.title}</span>
                  {group.plugin && <span className="group-badge">plugin</span>}
                  <span className="group-count">
                    {group.count ? `${group.count} skills` : "commands / hooks"}
                  </span>
                  <span className="result-open" aria-hidden="true">
                    <PlusIcon />
                  </span>
                </summary>
                <div className="group-body">
                  {skills.length === 0 ? (
                    <p className="group-empty">
                      This group ships commands or hooks instead of a <code>SKILL.md</code>.
                    </p>
                  ) : (
                    skills.map((skill) => (
                      <div className="group-skill" key={skill.path}>
                        <span>{skill.title}</span>
                        <code>{skill.path}</code>
                      </div>
                    ))
                  )}
                </div>
              </details>
            );
          })}
        </div>
      )}

      <PanelStatus
        left={`${filtered.length.toLocaleString("en-US")} of ${data.stats.skills} skills`}
        right={`${groups.length} groups in view`}
      />
    </div>
  );
}

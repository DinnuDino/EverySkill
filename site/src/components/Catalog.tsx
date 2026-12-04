import { useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import catalog from "../data/catalog.json";
import type { Catalog } from "../data/types";
import { COPY } from "../data/content";
import { ArrowUpRight } from "./Icons";
import { SectionIntro } from "./SectionIntro";
import { SkillPanel } from "./catalog/SkillPanel";
import { AgentPanel } from "./catalog/AgentPanel";
import { RulePanel } from "./catalog/RulePanel";
import { McpPanel } from "./catalog/McpPanel";

const data = catalog as Catalog;

type TabId = "skills" | "agents" | "rules" | "mcp";

const tabs: { id: TabId; label: string; count: number; panel: () => ReactNode }[] = [
  { id: "skills", label: "Skills", count: data.stats.skills, panel: () => <SkillPanel /> },
  { id: "agents", label: "Agents", count: data.stats.agents, panel: () => <AgentPanel /> },
  { id: "rules", label: "Rules", count: data.stats.rules, panel: () => <RulePanel /> },
  { id: "mcp", label: "MCP", count: data.stats.mcp, panel: () => <McpPanel /> },
];

export function Catalog() {
  const [tab, setTab] = useState<TabId>("skills");
  const reduced = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = tabs.find((item) => item.id === tab) ?? tabs[0];
  const ActivePanel = active.panel;

  const onTabKey = (event: KeyboardEvent, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    setTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="catalog" className="section catalog">
      <div className="container">
        <SectionIntro
          title={
            <>
              708 skills.
              <br />
              One search box.
            </>
          }
          intro="Search by job, filter by collection, or open the raw shelves. The site reads the same catalog the installer writes."
          meta={
            <div className="section-meta" aria-label="Catalog structure">
              <span>
                <b>{data.stats.groups}</b> groups
              </span>
              <span>
                <b>6</b> collections
              </span>
              <span>
                <b>{data.stats.commands}</b> commands
              </span>
            </div>
          }
        />

        <div className="catalog-console">
          <div className="console-bar">
            <div className="console-tabs" role="tablist" aria-label="Catalog contents">
              {tabs.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`catalog-tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls="catalog-panel"
                  tabIndex={tab === item.id ? 0 : -1}
                  className={tab === item.id ? "is-active" : undefined}
                  onClick={() => setTab(item.id)}
                  onKeyDown={(event) => onTabKey(event, index)}
                >
                  {item.label}
                  <b>{item.count}</b>
                </button>
              ))}
            </div>
            <span className="console-status">
              <i aria-hidden="true" />
              indexed
            </span>
          </div>

          <motion.div
            key={tab}
            id="catalog-panel"
            className="console-body"
            role="tabpanel"
            aria-labelledby={`catalog-tab-${tab}`}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
          >
            <ActivePanel />
          </motion.div>

          <div className="console-foot">
            <span>Generated from the repository, not a hand-written list.</span>
            <a
              href={`${COPY.repo}/blob/main/skills/USE-INDEX.md`}
              target="_blank"
              rel="noreferrer"
            >
              Open skills/USE-INDEX.md
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

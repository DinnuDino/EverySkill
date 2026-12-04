import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { otherHosts, workspaces } from "../data/content";
import { SectionIntro } from "./SectionIntro";
import { CopyButton } from "./CopyButton";
import { ArrowUpRight } from "./Icons";

function Snippet({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <pre className="target-snippet" aria-label="Install target configuration">
      <code>
        {lines.map((line, index) => {
          const match = line.match(/^(\s*)(".*?")(: )(".*?")(,?)$/);
          return (
            <span className="snippet-line" key={`${line}-${index}`}>
              <span className="snippet-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {match ? (
                <>
                  {match[1]}
                  <span className="snippet-key">{match[2]}</span>
                  {match[3]}
                  <span className="snippet-value">{match[4]}</span>
                  {match[5]}
                </>
              ) : (
                line
              )}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

export function Workspaces() {
  const [active, setActive] = useState(workspaces[0].id);
  const reduced = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = workspaces.find((workspace) => workspace.id === active) ?? workspaces[0];
  const activeIndex = workspaces.findIndex((workspace) => workspace.id === current.id);

  const onTabKey = (event: KeyboardEvent, index: number) => {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowUp") next = (index - 1 + workspaces.length) % workspaces.length;
    if (event.key === "ArrowDown") next = (index + 1) % workspaces.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = workspaces.length - 1;
    setActive(workspaces[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="workspaces" className="section workspaces">
      <div className="container">
        <SectionIntro
          title={
            <>
              One catalog.
              <br />
              Five native layouts.
            </>
          }
          intro="The installer reads the host, then writes the instruction block and content directories that host expects."
          meta={
            <div className="section-meta" aria-label="Workspace support">
              <span>
                <b>5</b> targets
              </span>
              <span>
                <b>2</b> more hosts
              </span>
              <span>
                <b>1</b> managed block
              </span>
            </div>
          }
        />

        <div className="workspace-layout">
          <div
            className="workspace-tabs"
            role="tablist"
            aria-label="Workspace targets"
            aria-orientation="vertical"
          >
            {workspaces.map((workspace, index) => (
              <button
                key={workspace.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`workspace-tab-${workspace.id}`}
                aria-selected={active === workspace.id}
                aria-controls="workspace-panel"
                tabIndex={active === workspace.id ? 0 : -1}
                className={active === workspace.id ? "is-active" : undefined}
                onClick={() => setActive(workspace.id)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <span className="workspace-tab-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="workspace-tab-name">{workspace.name}</span>
                <span className="workspace-tab-scope">{workspace.scope}</span>
              </button>
            ))}
          </div>

          <div
            className="workspace-panel"
            id="workspace-panel"
            role="tabpanel"
            aria-labelledby={`workspace-tab-${current.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="workspace-panel-inner"
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="workspace-panel-head">
                  <div>
                    <span className="workspace-scope-badge">{current.scope}</span>
                    <h3>{current.name}</h3>
                  </div>
                  <CopyButton text={current.snippet} label="Copy config" />
                </div>

                <div className="workspace-paths">
                  {current.paths.map((path) => (
                    <div className="workspace-path" key={path.label}>
                      <span>{path.label}</span>
                      <code>{path.value}</code>
                    </div>
                  ))}
                </div>

                <div className="workspace-code">
                  <div className="workspace-code-bar">
                    <span>targets.json</span>
                    <span>{current.id}</span>
                  </div>
                  <Snippet text={current.snippet} />
                </div>

                <p className="workspace-note">{current.note}</p>
              </motion.div>
            </AnimatePresence>

            <div className="workspace-panel-foot">
              <span className="workspace-step" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, "0")} / {String(workspaces.length).padStart(2, "0")}
              </span>
              <span>Also supported</span>
              {otherHosts.map((host) => (
                <span className="other-host" key={host.name}>
                  {host.name}
                  <code>{host.path}</code>
                </span>
              ))}
              <a href="https://github.com/DinnuDino/EverySkill/blob/main/system-instructions.json" target="_blank" rel="noreferrer">
                Full manifest
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "motion/react";
import catalog from "../data/catalog.json";
import type { Catalog } from "../data/types";
import { cloneCommand, COPY, installPrompt } from "../data/content";
import { goTo } from "../lib/scroll";
import { ArrowDown, ArrowUpRight, CopyIcon, GithubIcon, TerminalIcon } from "./Icons";
import { Counter } from "./Counter";
import { CopyButton } from "./CopyButton";

const data = catalog as Catalog;

const stats = [
  { value: data.stats.skills, label: "skills", note: `${data.stats.groups} groups` },
  { value: data.stats.agents, label: "agents", note: "narrow remits" },
  { value: data.stats.mcp, label: "MCP servers", note: "local + remote" },
  { value: data.stats.rules, label: "rule files", note: "loaded on demand" },
];

const hosts = ["Claude Code", "OpenCode", "Codex", "Gemini", "Cursor", "Windsurf", "AGENTS.md"];

export function Hero() {
  const reduced = useReducedMotion();
  const line = { hidden: { y: "112%" }, show: { y: "0%" } };

  return (
    <section id="top" className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-glow hero-glow-emerald" />
        <div className="hero-glow hero-glow-cyan" />
        <div className="hero-glow hero-glow-indigo" />
        <div className="hero-vignette" />
      </div>

      <div className="container hero-inner">
        <div className="hero-topline">
          <span className="status-chip">
            <span className="status-dot" aria-hidden="true" />
            Open source · MIT
          </span>
          <span className="hero-version">{data.stats.skills} skills indexed</span>
        </div>

        <motion.h1
          className="hero-title"
          initial={reduced ? false : "hidden"}
          animate="show"
          transition={{ staggerChildren: 0.075, delayChildren: 0.08 }}
        >
          <span className="hero-line">
            <motion.span variants={line} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
              Most of what
            </motion.span>
          </span>
          <span className="hero-line">
            <motion.span variants={line} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
              a vibecoder needs,
            </motion.span>
          </span>
          <span className="hero-line">
            <motion.span variants={line} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>
              installed once<span className="hero-period">.</span>
            </motion.span>
          </span>
        </motion.h1>

        <div className="hero-lower">
          <div className="hero-lead">
            <p>
              A portable catalog for the whole build loop. Skills, agents, rules, and MCP servers
              that install into the workspace you already use.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={COPY.repo} target="_blank" rel="noreferrer">
                <GithubIcon size={15} />
                Get the repository
                <ArrowUpRight size={14} />
              </a>
              <button
                className="button button-ghost"
                type="button"
                onClick={() => goTo("catalog")}
              >
                Browse the catalog
                <ArrowDown size={14} />
              </button>
            </div>
          </div>

          <div className="hero-terminal">
            <div className="terminal">
              <div className="terminal-bar">
                <div className="terminal-title">
                  <TerminalIcon size={13} />
                  <span>shell</span>
                  <span className="terminal-path">~/everyskill</span>
                </div>
                <CopyButton text={cloneCommand} label="Copy command" />
              </div>
              <pre className="terminal-body">
                <code>
                  <span className="t-line">
                    <span className="t-prompt">$</span>{" "}
                    <span className="t-command">git clone</span>{" "}
                    https://github.com/DinnuDino/EverySkill.git
                    <span className="t-caret" aria-hidden="true" />
                  </span>
                  <span className="t-line t-comment">
                    # then hand the prompt to your agent
                  </span>
                  <span className="t-line t-dim">
                    <span className="t-prompt">›</span> paste the installer prompt into your agent
                  </span>
                </code>
              </pre>
              <div className="terminal-foot">
                <span className="terminal-state">
                  <i aria-hidden="true" />
                  ready
                </span>
                <div className="terminal-actions">
                  <CopyButton text={installPrompt} label="Copy prompt" />
                  <a href={COPY.install} target="_blank" rel="noreferrer">
                    Install guide
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
            <p className="hero-terminal-note">
              <CopyIcon size={11} />
              One clone. Then the installer merges the managed block.
            </p>
          </div>
        </div>

        <div className="hero-stats" role="list" aria-label="Catalog totals">
          {stats.map((stat) => (
            <div className="stat-pill" role="listitem" key={stat.label}>
              <span className="stat-value">
                <Counter value={stat.value} />
              </span>
              <span className="stat-text">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-note">{stat.note}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="hero-hosts">
          <span className="hero-hosts-label">Writes to</span>
          <ul>
            {hosts.map((host) => (
              <li key={host}>{host}</li>
            ))}
          </ul>
          <span className="hero-hosts-note">Native paths, one managed block</span>
        </div>
      </div>
    </section>
  );
}

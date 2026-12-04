import { motion, useReducedMotion } from "motion/react";
import { COPY, cloneCommand, installPrompt } from "../data/content";
import { SectionIntro } from "./SectionIntro";
import { CopyButton } from "./CopyButton";
import { ArrowUpRight, GithubIcon, TerminalIcon } from "./Icons";

const steps = [
  {
    title: "Clone the catalog",
    body: "Put the repository somewhere the host agent can read.",
  },
  {
    title: "Hand over the prompt",
    body: "The installer reads the manifest, backs up the target, and merges the managed block.",
  },
  {
    title: "Restart the host",
    body: "Skills, agents, commands, rules, and MCP definitions are in their native locations.",
  },
];

export function Install() {
  const reduced = useReducedMotion();

  return (
    <section id="install" className="section install">
      <div className="container">
        <div className="install-shell">
          <div className="install-glow" aria-hidden="true" />
          <div className="install-inner">
            <SectionIntro
              title={
                <>
                  One clone. One prompt.
                  <br />
                  Then it's yours.
                </>
              }
              intro="There is no wizard to click through. The installer works from the repository, the host, and a single prompt."
              meta={
                <div className="section-meta" aria-label="Install contents">
                  <span>
                    <b>708</b> skills
                  </span>
                  <span>
                    <b>79</b> agents
                  </span>
                  <span>
                    <b>7</b> servers
                  </span>
                </div>
              }
            />

            <div className="install-layout">
              <ol className="install-steps">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="install-step-index">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                      {index === 0 && <code className="install-step-code">{cloneCommand}</code>}
                    </div>
                  </li>
                ))}
              </ol>

              <motion.div
                className="install-terminal"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="terminal-bar">
                  <div className="terminal-title">
                    <TerminalIcon size={13} />
                    <span>installer</span>
                    <span className="terminal-path">prompt.txt</span>
                  </div>
                  <CopyButton text={installPrompt} label="Copy prompt" />
                </div>
                <div className="install-prompt-body">
                  <span className="install-prompt-mark" aria-hidden="true">
                    ›
                  </span>
                  <p>{installPrompt}</p>
                </div>
                <div className="install-managed">
                  <span>Managed block</span>
                  <div>
                    <code>&lt;!-- BEGIN EVERYSKILL INSTRUCTIONS --&gt;</code>
                    <code>&lt;!-- END EVERYSKILL INSTRUCTIONS --&gt;</code>
                  </div>
                </div>
                <div className="install-terminal-foot">
                  <span className="terminal-state">
                    <i aria-hidden="true" />
                    ready to install
                  </span>
                  <span>Backup, merge, copy, validate</span>
                </div>
              </motion.div>
            </div>

            <div className="install-foot">
              <a className="button button-primary" href={COPY.repo} target="_blank" rel="noreferrer">
                <GithubIcon size={15} />
                Open the repository
                <ArrowUpRight size={14} />
              </a>
              <a className="install-link" href={COPY.install} target="_blank" rel="noreferrer">
                Read the install guide
                <ArrowUpRight size={13} />
              </a>
              <span className="install-foot-note">Open source · MIT · DinnuDino</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

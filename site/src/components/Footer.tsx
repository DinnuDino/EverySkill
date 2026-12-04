import { COPY } from "../data/content";
import { ArrowUpRight, GithubIcon, LogoMark } from "./Icons";
import { scrollTop } from "../lib/scroll";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a
            className="footer-mark"
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollTop();
            }}
          >
            <LogoMark size={34} />
            <span>
              EverySkill<span className="footer-dot">.</span>
            </span>
          </a>
          <button type="button" className="footer-top-button" onClick={scrollTop}>
            Back to top
            <span aria-hidden="true">↑</span>
          </button>
        </div>

        <div className="footer-grid">
          <div className="footer-claim">
            <p>Most of what a vibecoder needs, installed once.</p>
            <div className="footer-counts">
              <span>708 skills</span>
              <span>79 agents</span>
              <span>126 rules</span>
              <span>7 hosts</span>
            </div>
          </div>

          <div className="footer-col">
            <span>Repository</span>
            <a href={COPY.repo} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={12} />
            </a>
            <a href={COPY.readme} target="_blank" rel="noreferrer">
              README <ArrowUpRight size={12} />
            </a>
            <a href={COPY.install} target="_blank" rel="noreferrer">
              Install <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="footer-col">
            <span>Details</span>
            <a href={COPY.notice} target="_blank" rel="noreferrer">
              Attribution <ArrowUpRight size={12} />
            </a>
            <a href={COPY.license} target="_blank" rel="noreferrer">
              License <ArrowUpRight size={12} />
            </a>
            <a href={COPY.verify} target="_blank" rel="noreferrer">
              Verify <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="footer-col footer-col-note">
            <span>Colophon</span>
            <p>
              Geist and JetBrains Mono. React, Motion, and a generated catalog. Built as a field
              manual, not a brochure.
            </p>
            <a className="footer-github" href={COPY.repo} target="_blank" rel="noreferrer">
              <GithubIcon size={13} />
              github.com/DinnuDino/EverySkill
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>MIT license</span>
          <span>© 2026 DinnuDino</span>
          <span>The Real Code</span>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { COPY } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";
import { goTo } from "../lib/scroll";
import { GithubIcon, LogoMark, MenuIcon } from "./Icons";

const links = [
  { id: "lifecycle", label: "Lifecycle" },
  { id: "catalog", label: "Catalog" },
  { id: "workspaces", label: "Workspaces" },
  { id: "install", label: "Install" },
  { id: "source", label: "Source" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 190, damping: 30, mass: 0.35 });
  const active = useActiveSection();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 20));

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jump = (id: string) => {
    setOpen(false);
    goTo(id);
  };

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <motion.div className="nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="nav-inner">
        <a
          className="wordmark"
          href="#top"
          aria-label="EverySkill, back to top"
          onClick={(event) => {
            event.preventDefault();
            jump("top");
          }}
        >
          <LogoMark />
          <span>EverySkill</span>
        </a>

        <nav className="nav-links" aria-label="Sections">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "is-active" : undefined}
              aria-current={active === link.id ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                jump(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-github" href={COPY.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
          <button className="nav-install" type="button" onClick={() => jump("install")}>
            Install
          </button>
          <button
            className="nav-menu"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              {links.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    jump(link.id);
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {link.label}
                </a>
              ))}
              <a className="mobile-menu-repo" href={COPY.repo} target="_blank" rel="noreferrer">
                <GithubIcon size={15} />
                github.com/DinnuDino/EverySkill
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

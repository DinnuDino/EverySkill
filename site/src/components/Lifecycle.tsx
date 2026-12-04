import { useRef } from "react";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { stages } from "../data/content";
import type { Stage } from "../data/content";
import { SectionIntro } from "./SectionIntro";
import { StageIcon } from "./StageIcon";

function StageCard({ stage, index }: { stage: Stage; index: number }) {
  const reduced = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 22, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 22, mass: 0.6 });
  const frame = useRef(0);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    element.style.setProperty("--mx", `${x}px`);
    element.style.setProperty("--my", `${y}px`);

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const px = x / rect.width;
      const py = y / rect.height;
      const sway = reduced ? 2.2 : 7;
      const pitch = reduced ? 1.8 : 6;
      rotateY.set((px - 0.5) * sway);
      rotateX.set(-(py - 0.5) * pitch);
    });
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    rotateX.set(0);
    rotateY.set(0);
  };

  const spinX = reduced ? rotateX : springX;
  const spinY = reduced ? rotateY : springY;

  return (
    <motion.article
      className={`stage-card span-${stage.span}`}
      data-stage={stage.id}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px -6% 0px" }}
      transition={{
        duration: 0.55,
        delay: reduced ? 0 : Math.min(index * 0.03, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        rotateX: spinX,
        rotateY: spinY,
        transformPerspective: 1100,
      }}
    >
      <span className="stage-glare" aria-hidden="true" />
      <span className="stage-shine" aria-hidden="true" />
      <div className="stage-card-top">
        <span className="stage-icon">
          <StageIcon name={stage.icon} />
        </span>
        <span className="stage-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{stage.title}</h3>
      <p>{stage.body}</p>
      <ul className="stage-examples" aria-label={`${stage.title} example skills`}>
        {stage.examples.map((example) => (
          <li key={example}>
            <code>{example}</code>
          </li>
        ))}
      </ul>
      {stage.id === "learning" && (
        <div className="study-plan" aria-hidden="true">
          <span>Diagnose</span>
          <span>Plan</span>
          <span>Practice</span>
          <span>Retest</span>
        </div>
      )}
    </motion.article>
  );
}

export function Lifecycle() {
  return (
    <section id="lifecycle" className="section lifecycle">
      <div className="container">
        <SectionIntro
          title={
            <>
              The loop, in
              <br />
              thirteen stages.
            </>
          }
          intro="The catalog follows the work from the first vague request to the last release note. Each card is a shelf you can open."
          meta={
            <div className="section-meta" aria-label="Lifecycle totals">
              <span>
                <b>13</b> stages
              </span>
              <span>
                <b>708</b> skills
              </span>
              <span>
                <b>12</b> engines
              </span>
            </div>
          }
        />

        <div className="stage-grid">
          {stages.map((stage, index) => (
            <StageCard key={stage.id} stage={stage} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

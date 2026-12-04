import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionIntro({
  title,
  intro,
  meta,
}: {
  title: ReactNode;
  intro: string;
  meta?: ReactNode;
}) {
  return (
    <div className="section-intro">
      <Reveal>
        <h2>{title}</h2>
      </Reveal>
      <Reveal delay={0.06}>
        <div className="section-intro-side">
          <p>{intro}</p>
          {meta}
        </div>
      </Reveal>
    </div>
  );
}

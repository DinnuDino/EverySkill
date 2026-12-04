import { COPY, upstreams } from "../data/content";
import { SectionIntro } from "./SectionIntro";
import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./Icons";

export function Source() {
  return (
    <section id="source" className="section source">
      <div className="container">
        <SectionIntro
          title={
            <>
              Built on work
              <br />
              you can read.
            </>
          }
          intro="EverySkill packages and adapts open work from engineering teams and independent builders. The originals are one click away."
          meta={
            <div className="section-meta" aria-label="Provenance">
              <span>
                <b>{upstreams.length}</b> upstreams
              </span>
              <span>
                <b>MIT</b> packaging
              </span>
              <span>
                <b>NOTICE</b> on file
              </span>
            </div>
          }
        />

        <Reveal>
          <div className="upstream-grid">
            {upstreams.map((upstream) => (
              <a
                className="upstream-row"
                key={`${upstream.name}-${upstream.project}`}
                href={upstream.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="upstream-name">{upstream.name}</span>
                <span className="upstream-project">{upstream.project}</span>
                <span className="upstream-note">{upstream.note}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </Reveal>

        <div className="source-foot">
          <p>
            Skill names describe the job so you can find a capability before you know which project
            popularized it. Attribution and license details live in{" "}
            <a href={COPY.notice} target="_blank" rel="noreferrer">
              NOTICE.md
            </a>
            .
          </p>
          <a href={COPY.notice} target="_blank" rel="noreferrer">
            Read the attribution list
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}

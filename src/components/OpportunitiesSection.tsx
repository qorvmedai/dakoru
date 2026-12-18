import { OPPORTUNITIES } from "../data/academyData";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

export function OpportunitiesSection() {
  return (
    <section id="opportunities" className="section section--white">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow--light">
              Possible Creative &amp; Business Directions
            </span>
            <h2 className="section-title">
              What Could You Actually Do With Your Smartphone &amp; AI?
            </h2>
            <p className="section-subtitle">
              Imagine creating stunning product advertisements without
              organising expensive photoshoots, or building an entire content
              page around AI-generated characters and cinematic stories without
              having to appear on camera every time. You don&apos;t have to
              pursue all of them — you only need to discover what becomes
              possible.{" "}
              <em>
                The opportunities are there to explore; what you do with the
                skills is up to you.
              </em>
            </p>
          </div>
        </Reveal>

        <div className="grid-3">
          {OPPORTUNITIES.map((opp) => (
            <Reveal key={opp.number}>
              <article className="card-light">
                <span className="eyebrow eyebrow--light">
                  Path {opp.number}
                </span>
                <h3 className="card-light__title">{opp.title}</h3>
                <p className="card-light__desc">{opp.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <CtaButton
            label="I Want To Be Part Of It"
            caption="Learning the skills creates possibilities — your results depend on practice and application."
            variant="dark"
          />
        </Reveal>
      </div>
    </section>
  );
}

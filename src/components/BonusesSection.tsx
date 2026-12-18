import { BONUSES } from "../data/academyData";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

export function BonusesSection() {
  return (
    <section id="bonuses" className="section section--ivory">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow--light">
              And That&apos;s Not All You Walk Away With
            </span>
            <h2 className="section-title">
              4 Additional Resources Included At No Extra Cost
            </h2>
            <p className="section-subtitle">
              Beyond creating AI twins, producing cinematic videos, building
              digital characters and designing stunning visuals,{" "}
              <em>
                what happens when you take these creative abilities and start
                putting them to work? How do you turn what you can create into
                something people are willing to pay for?
              </em>{" "}
              We are serious about making this first batch count, so you won&apos;t
              pay an extra naira for any of these 4 bonuses.
            </p>
          </div>
        </Reveal>

        <div className="grid-2">
          {BONUSES.map((bonus) => (
            <Reveal key={bonus.number}>
              <article className="card-light">
                <span className="eyebrow eyebrow--light">{bonus.badge}</span>
                <h3 className="card-light__title">{bonus.title}</h3>
                {bonus.description.map((para, idx) => (
                  <p key={idx} className="card-light__desc">
                    {para}
                  </p>
                ))}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p
            className="section-subtitle"
            style={{ maxWidth: 700, marginInline: "auto", marginTop: 32 }}
          >
            That is 4 additional resources on top of{" "}
            <strong>The Artificial Intelligence Revolution Experience</strong>,
            giving you practical tools to learn, create and explore real
            opportunities without paying a single extra naira.
          </p>
          <CtaButton label="I Want To Be Part Of It" variant="dark" />
        </Reveal>
      </div>
    </section>
  );
}

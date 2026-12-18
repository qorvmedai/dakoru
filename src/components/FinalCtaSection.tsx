import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

export function FinalCtaSection() {
  return (
    <>
      <section className="section section--charcoal">
        <div className="container container--narrow">
          <Reveal>
            <span className="eyebrow eyebrow--dark">
              Ready To Start Creating With AI?
            </span>
            <h2 className="section-title">
              You Don&apos;t Need To Be An Expert To Begin
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 16 }}>
              You don&apos;t need previous experience. You don&apos;t need an
              expensive production setup. You simply need to be willing to
              learn, experiment and put your new skills into practice.
            </p>
            <p className="section-subtitle" style={{ marginBottom: 28 }}>
              We&apos;ve brought the training together, included additional
              resources and made this first-batch opportunity accessible at a
              special introductory price. Now it&apos;s your turn to take the
              first step.
            </p>

            <p className="pricing-regular">
              THE AI MASTERY EXPERIENCE • Regular Price:{" "}
              <span>₦59,000</span>
            </p>
            <div className="pricing-founding">₦9,999</div>
            <p className="section-subtitle">
              Join DKB AI Academy today. Let&apos;s learn, create and grow
              together!
            </p>

            <CtaButton
              label="I Want To Be Part Of It"
              caption="Pre-recorded, self-paced • Smartphone-friendly • First-batch founding price"
            />
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__brand">
            DKB <span className="text-peach">AI Academy</span>
          </div>
          <p style={{ marginBottom: 6 }}>
            The Artificial Intelligence Revolution Experience • Taught by
            Dakoru Briggs (DKB)
          </p>
          <p style={{ marginBottom: 0, opacity: 0.78 }}>
            Results depend on individual practice and application. Third-party
            AI tool subscriptions are independent of course enrolment.
          </p>
        </div>
      </footer>
    </>
  );
}

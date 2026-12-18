import { TUTOR_PROFILE } from "../data/academyData";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

export function TutorSection() {
  return (
    <section id="tutor" className="section section--dark">
      <div className="container">
        <Reveal>
          <div className="tutor-card">
            <span className="eyebrow eyebrow--dark">Meet The Tutor</span>

            <h2 className="section-title" style={{ marginBottom: 4 }}>
              {TUTOR_PROFILE.name}
            </h2>

            <div className="tutor-roles" aria-label="Tutor roles">
              {TUTOR_PROFILE.roles.map((role) => (
                <span key={role} className="tutor-role-pill">
                  {role}
                </span>
              ))}
            </div>

            <div className="tutor-photo-frame">
              <img
                src="/images/dakoru-briggs.jpg"
                alt="Dakoru Briggs (DKB), founder and tutor of DKB AI Academy"
                width={720}
                height={900}
                loading="lazy"
                className="tutor-photo"
              />
            </div>

            <div className="tutor-bio">
              {TUTOR_PROFILE.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div>
              <span
                className="cta-caption"
                style={{ display: "block", marginBottom: 10 }}
              >
                Brands &amp; Businesses DKB Has Worked With
              </span>
              <div className="tutor-brands">
                {TUTOR_PROFILE.brands.map((brand) => (
                  <span key={brand} className="tutor-brand-tag">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            <blockquote className="tutor-quote">
              “{TUTOR_PROFILE.goalQuote}”
            </blockquote>

            <CtaButton label="I Want To Be Part Of It" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

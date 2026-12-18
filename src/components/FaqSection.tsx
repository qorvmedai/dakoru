import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data/academyData";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section section--white">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow--light">
              Frequently Asked Questions
            </span>
            <h2 className="section-title">Everything You Need To Know</h2>
            <p className="section-subtitle">
              Before you make your decision to join The AI Mastery Experience,
              we&apos;ve answered the most important questions below so you know
              exactly what you&apos;re signing up for, what you&apos;ll learn
              and what to expect.
            </p>
          </div>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const triggerId = `faq-trigger-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
              >
                <button
                  id={triggerId}
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(faq.id)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className="faq-icon"
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="faq-panel"
                  >
                    {faq.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {faq.bullets && (
                      <ul>
                        {faq.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {faq.closingParagraphs?.map((p, idx) => (
                      <p key={`close-${idx}`}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

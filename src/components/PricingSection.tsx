import { CheckCircle2 } from "lucide-react";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

const OFFER_INCLUDES = [
  "All 9 Core AI Content Creation Modules (AI Twin, Characters, Cinematic Videos & Movies, Fashion Campaigns, UGC, Podcasts, Cooking Vlogs & GRWM, Flyers, Voice Cloning)",
  "Bonus 1: AI Monetization Training",
  "Bonus 2: UK TikTok Account Creation Training",
  "Bonus 3: 300+ Ready-To-Use AI Prompts",
  "Bonus 4: Affiliate Marketing Training",
  "Pre-recorded, self-paced lessons designed for your smartphone",
  "Lifetime access to the programme's training materials & bonuses (independent of third-party AI tool subscriptions)",
  "Access to the Private Telegram Class Group & Private WhatsApp Community",
];

export function PricingSection() {
  return (
    <section id="pricing" className="section section--ivory">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow--light">
              First Official Launch • Founding Batch
            </span>
            <h2 className="section-title">
              Your Opportunity To Become One Of The First Students Of DKB AI
              Academy Starts Here
            </h2>
            <p className="section-subtitle">
              Because we genuinely want our first students to have a worthwhile
              experience, DKB and her team are committed to giving you practical
              guidance and training you can put into action. We are opening the
              doors to The AI Mastery Experience for the very first time at a
              special first-batch price.
            </p>
          </div>

          <div className="pricing-card">
            <span className="eyebrow eyebrow--dark">
              Founding-Student First-Batch Offer
            </span>

            <p className="pricing-regular">
              Regular Programme Price: <span>₦59,000</span>
            </p>

            <div className="pricing-founding">₦9,999</div>

            <p className="section-subtitle" style={{ maxWidth: 580, marginInline: "auto" }}>
              One-time payment for everything shown on this page, without
              paying an extra naira for the bonuses. Experience the programme
              from the very beginning and become part of the first chapter of{" "}
              <strong>DKB AI Academy</strong>.
            </p>

            <ul className="pricing-list">
              {OFFER_INCLUDES.map((item, idx) => (
                <li key={idx} className="pricing-list__item">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <CtaButton
              label="I Want To Be Part Of It — ₦9,999"
              caption="Introductory first-batch price • May change after the founding batch"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

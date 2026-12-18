import {
  UserCheck,
  Sparkles,
  Film,
  Shirt,
  Video,
  Mic,
  Utensils,
  Layout,
  AudioLines,
  CheckCircle2,
  PlayCircle,
  Users,
} from "lucide-react";
import { CORE_MODULES, type CurriculumItem } from "../data/academyData";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

const ICON_MAP: Record<CurriculumItem["icon"], typeof Sparkles> = {
  UserCheck,
  Sparkles,
  Film,
  Shirt,
  Video,
  Mic,
  Utensils,
  Layout,
  AudioLines,
};

export function CurriculumSection() {
  return (
    <section id="curriculum" className="section section--charcoal">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow--dark">
              Core Learning Components
            </span>
            <h2 className="section-title">
              What Exactly Are You Getting Inside The AI Mastery Experience?
            </h2>
            <p className="section-subtitle">
              You are getting access to an entire creative production toolkit
              that puts capabilities previously associated with professional
              content creators, designers, video producers and digital
              storytellers right at your fingertips — <strong>all from your phone</strong>.
            </p>
          </div>
        </Reveal>

        <div className="grid-3">
          {CORE_MODULES.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.number}>
                <article className="card-dark">
                  <div className="card-dark__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="card-dark__num">Module {item.number}</span>
                  <h3 className="card-dark__title">{item.title}</h3>
                  <p className="card-dark__desc">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="included-strip">
            <span className="eyebrow eyebrow--dark">
              Your Enrolment Also Comes With
            </span>
            <p className="section-subtitle">
              That is only the beginning. You are getting a practical starting
              point for exploring AI creativity, digital content production and
              the opportunities emerging around them.
            </p>
            <ul className="included-strip__list">
              <li className="included-strip__item">
                <PlayCircle size={22} aria-hidden="true" />
                <span>
                  <strong>Pre-recorded &amp; self-paced</strong> beginner-friendly
                  lessons you can follow using your phone
                </span>
              </li>
              <li className="included-strip__item">
                <CheckCircle2 size={22} aria-hidden="true" />
                <span>
                  <strong>Lifetime access</strong> to the programme training
                  materials
                </span>
              </li>
              <li className="included-strip__item">
                <Users size={22} aria-hidden="true" />
                <span>
                  <strong>Private Telegram Class Group</strong> &amp;{" "}
                  <strong>Private WhatsApp Community</strong>
                </span>
              </li>
            </ul>
          </div>

          <CtaButton label="I Want To Be Part Of It" />
        </Reveal>
      </div>
    </section>
  );
}

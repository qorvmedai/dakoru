import { PlayCircle, Smartphone, Sparkles, Clock } from "lucide-react";
import { CtaButton } from "./CtaButton";

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <span className="eyebrow eyebrow--dark">
          <Sparkles size={14} aria-hidden="true" />
          First Official Batch • DKB AI Academy
        </span>

        <h1 className="hero__title">
          After This “<em>Artificial Intelligence Revolution Experience</em>”, You
          Will Discover How To Create AI Content That Can Unlock Business &amp;
          Income Opportunities in 2027 And Beyond.
        </h1>

        <p className="hero__lead">
          Create realistic AI twins, stunning digital characters, cinematic
          videos, AI movies, fashion campaigns, UGC videos and professional
          designs — <strong>all using just your phone</strong>. Yes, yes, yes.
        </p>

        <div className="hero__pills" aria-label="Programme format highlights">
          <span className="hero__pill">
            <PlayCircle size={16} aria-hidden="true" />
            Pre-recorded lessons
          </span>
          <span className="hero__pill">
            <Clock size={16} aria-hidden="true" />
            Learn at your own pace
          </span>
          <span className="hero__pill">
            <Smartphone size={16} aria-hidden="true" />
            100% Smartphone-friendly
          </span>
        </div>

        <CtaButton
          label="I Want To Be Part Of It — ₦9,999"
          caption="Founding-student first-batch price (Regular price: ₦59,000)"
        />
      </div>
    </section>
  );
}

import { ShieldCheck } from "lucide-react";
import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

export function HonestDisclosure() {
  return (
    <section id="disclosure" className="section section--white">
      <div className="container">
        <Reveal>
          <div className="disclosure-card">
            <span className="eyebrow eyebrow--light">
              <ShieldCheck size={14} aria-hidden="true" />
              Before You Proceed — Read Our
            </span>

            <h2 className="section-title">Honest Launch Disclosure</h2>

            <div className="disclosure-callout">
              There are no testimonials, no success stories, no thousands of
              dollars screenshots, and no students or mentees yet. That is why
              we are putting everything into this first batch, and we want your
              results to be the first on our page as an honest success story.
            </div>

            <div className="disclosure-body">
              <p>
                We are opening enrolment for{" "}
                <strong>The Artificial Intelligence Revolution Experience</strong>{" "}
                for the very first time. Yes, for the very first time!
              </p>
              <p>
                We would rather be upfront with you and not hide our starting
                point — after all, everything has a first time. At this point, we
                don&apos;t have student testimonials yet, we don&apos;t even have
                students yet, and we won&apos;t pretend otherwise. We won&apos;t
                fake testimonials, borrow them like most academies, or
                manufacture success stories just to convince you to enrol. We
                won&apos;t.
              </p>
              <p>
                However, we have put our very best into bringing together
                practical AI lessons, techniques and resources you won&apos;t
                easily find packaged together elsewhere in most beginner courses —
                from creating your own AI twin, realistic AI characters and
                cinematic videos to producing AI movies, cartoons, UGC videos,
                fashion content, AI podcasts, professional flyers and even
                cloning your voice.
              </p>
              <p>
                We have also included additional resources on monetizing your AI
                skills, creating a UK TikTok account, affiliate marketing and
                over 300 ready-to-use AI prompts. All lessons are{" "}
                <strong>pre-recorded</strong> so you can follow them at your own
                pace around your existing schedule.
              </p>
              <p>
                Now, we want you to experience all of this firsthand, create
                amazing things with what you learn, and help us build this
                academy with your honest testimonials.
              </p>

              <div className="disclosure-highlight">
                We are making this first-batch opportunity available for just
                ₦9,999 instead of ₦59,000 — the regular cost of this programme.
              </div>
            </div>

            <CtaButton label="I Want To Be Part Of It" variant="dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { ENROLL_URL } from "../data/academyData";

interface CtaButtonProps {
  label?: string;
  caption?: string;
  variant?: "peach" | "dark";
}

export function CtaButton({
  label = "I Want To Be Part Of It",
  caption,
  variant = "peach",
}: CtaButtonProps) {
  return (
    <div className="cta-wrap">
      <a
        href={ENROLL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={
          variant === "dark"
            ? "btn-primary btn-primary--dark-outline"
            : "btn-primary"
        }
      >
        <span>{label}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      {caption && <span className="cta-caption">{caption}</span>}
    </div>
  );
}

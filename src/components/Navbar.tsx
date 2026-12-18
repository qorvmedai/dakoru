import { ENROLL_URL } from "../data/academyData";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand">
          <span>DKB</span>
          <span className="navbar__brand-accent">AI Academy</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          <a href="#disclosure">Launch Note</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#bonuses">Bonuses</a>
          <a href="#tutor">Meet DKB</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a
          href={ENROLL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__cta"
        >
          Enrol (₦9,999)
        </a>
      </div>
    </header>
  );
}

import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { HonestDisclosure } from "./components/HonestDisclosure";
import { CurriculumSection } from "./components/CurriculumSection";
import { BonusesSection } from "./components/BonusesSection";
import { OpportunitiesSection } from "./components/OpportunitiesSection";
import { TutorSection } from "./components/TutorSection";
import { PricingSection } from "./components/PricingSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HonestDisclosure />
        <CurriculumSection />
        <BonusesSection />
        <OpportunitiesSection />
        <TutorSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
    </>
  );
}

export default App;

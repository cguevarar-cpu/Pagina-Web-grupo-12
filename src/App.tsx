import { useState } from 'react';
import { AdaptationsSection } from './components/AdaptationsSection';
import { CreditsModal } from './components/CreditsModal';
import { DuaSection } from './components/DuaSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalSection } from './components/LegalSection';
import { MathCaseStudy } from './components/MathCaseStudy';
import { UdaiDiacSection } from './components/UdaiDiacSection';

export default function App() {
  const [creditsOpen, setCreditsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0E1726]">
      <Header />

      <main>
        <HeroSection onOpenCredits={() => setCreditsOpen(true)} />
        <LegalSection />
        <UdaiDiacSection />
        <AdaptationsSection />
        <DuaSection />
        <MathCaseStudy />
        <FaqSection />
      </main>

      <Footer onOpenCredits={() => setCreditsOpen(true)} />

      <CreditsModal
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
      />
    </div>
  );
}

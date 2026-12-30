import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PointOfViewSection } from './components/PointOfViewSection';
import { WhoWeAreSection } from './components/WhoWeAreSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { TheValueSection } from './components/TheValueSection';
import { CreativeLensSection } from './components/CreativeLensSection';
import { PartnerWithUsSection } from './components/PartnerWithUsSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const SECTION_IDS = [
  'hero',
  'point-of-view',
  'who-we-are',
  'what-we-do',
  'how-we-work',
  'the-value',
  'creative-lens',
  'partner-with-us',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141413] text-[#F6F2E9]">
        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection />
          <PointOfViewSection />
          <WhoWeAreSection />
          <WhatWeDoSection />
          <HowWeWorkSection />
          <TheValueSection />
          <CreativeLensSection />
          <PartnerWithUsSection />
        </main>

        <ContactSection />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;

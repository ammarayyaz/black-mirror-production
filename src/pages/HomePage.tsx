import React from 'react';
import { EditorialHero } from '../components/home/EditorialHero';
import { BrandsMarquee } from '../components/home/BrandsMarquee';
import { ManifestoSection } from '../components/home/ManifestoSection';
import { FilmsSection } from '../components/home/FilmsSection';
import { AboutPhilosophySection } from '../components/home/AboutPhilosophySection';
import { GearStackSection } from '../components/home/GearStackSection';
import { FaqSection } from '../components/home/FaqSection';
import { ContactEditorialSection } from '../components/home/ContactEditorialSection';

export interface HomePageProps {
  onOpenReel?: (videoSrc?: string) => void;
  isMuted?: boolean;
  onToggleSound?: () => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenInquire?: () => void;
  onShowToast?: (msg: string) => void;
  isReelModalOpen?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenReel,
  isMuted = false,
  onToggleSound = () => {},
  isDark = true,
  onToggleTheme = () => {},
  onOpenInquire = () => {},
  onShowToast = () => {},
  isReelModalOpen = false,
}) => {
  return (
    <div className="w-full overflow-x-hidden max-w-full">
      {/* 01: Hero Frame with Background Video */}
      <EditorialHero
        onOpenReel={onOpenReel}
        isMuted={isMuted}
        onToggleSound={onToggleSound}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onOpenInquire={onOpenInquire}
        isReelModalOpen={isReelModalOpen}
      />

      {/* Client Brands Continuous Marquee Slider */}
      <BrandsMarquee />

      {/* Main Page Container */}
      <main className="page-container">
        {/* Cinematic Manifesto Section */}
        <ManifestoSection />

        {/* 02: Films & Selected Works Showcase */}
        <FilmsSection onOpenReel={onOpenReel} />

        {/* 03: Profile, Philosophy & Services */}
        <AboutPhilosophySection />

        {/* 04: Cinema Gear Rig & Post-Production Suite */}
        <GearStackSection />

        {/* Studio Production FAQs */}
        <FaqSection />

        {/* 05: Contact & Initiation Block */}
        <ContactEditorialSection
          onOpenInquire={onOpenInquire}
          onShowToast={onShowToast}
        />
      </main>
    </div>
  );
};

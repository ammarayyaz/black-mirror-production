import React from 'react';
import { EditorialHero } from '../components/home/EditorialHero';
import { BrandsMarquee } from '../components/home/BrandsMarquee';
import { FilmsSection } from '../components/home/FilmsSection';
import { AboutPhilosophySection } from '../components/home/AboutPhilosophySection';
import { FaqSection } from '../components/home/FaqSection';
import { ContactEditorialSection } from '../components/home/ContactEditorialSection';

export interface HomePageProps {
  onOpenReel?: (videoSrc?: string) => void;
  isMuted?: boolean;
  onToggleSound?: () => void;
  onOpenInquire?: () => void;
  onShowToast?: (msg: string) => void;
  isReelModalOpen?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenReel,
  isMuted = false,
  onToggleSound = () => {},
  onOpenInquire = () => {},
  onShowToast = () => {},
  isReelModalOpen = false,
}) => {
  return (
    <div className="w-full overflow-x-hidden max-w-full">
      <EditorialHero
        onOpenReel={onOpenReel}
        isMuted={isMuted}
        onToggleSound={onToggleSound}
        isReelModalOpen={isReelModalOpen}
      />

      <BrandsMarquee />

      <main className="page-container">
        <FilmsSection onOpenReel={onOpenReel} />
        <AboutPhilosophySection />
        <FaqSection />
        <ContactEditorialSection onOpenInquire={onOpenInquire} onShowToast={onShowToast} />
      </main>
    </div>
  );
};

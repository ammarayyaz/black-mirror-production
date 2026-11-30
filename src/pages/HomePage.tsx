import React from 'react';
import { EditorialHero } from '../components/home/EditorialHero';
import { BrandsMarquee } from '../components/home/BrandsMarquee';
import { FilmsSection } from '../components/home/FilmsSection';
import { AboutPhilosophySection } from '../components/home/AboutPhilosophySection';
import { FaqSection } from '../components/home/FaqSection';
import { VisionMissionSection } from '../components/home/VisionMissionSection';
import { BehindTheScenes } from '../components/home/BehindTheScenes';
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
    // overflow-x: clip (not hidden) so the camera intro's sticky stage can pin.
    <div className="w-full overflow-x-clip max-w-full">
      <EditorialHero
        onOpenReel={onOpenReel}
        isMuted={isMuted}
        onToggleSound={onToggleSound}
        isReelModalOpen={isReelModalOpen}
      />

      {/* Camera intro (src/components/intro/CameraIntro.tsx) is parked for now.
          To bring it back, render it here:
          <CameraIntro onOpenFilms={() => smoothScrollToId('films')} /> */}

      <BrandsMarquee />

      <main className="page-container">
        <FilmsSection onOpenReel={onOpenReel} />
        <AboutPhilosophySection />
        <VisionMissionSection />
        <BehindTheScenes />
        <FaqSection />
        <ContactEditorialSection onOpenInquire={onOpenInquire} onShowToast={onShowToast} />
      </main>
    </div>
  );
};

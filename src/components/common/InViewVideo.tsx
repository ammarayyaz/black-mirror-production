import React, { useEffect, useRef } from 'react';

type InViewVideoProps = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'autoPlay'>;

/**
 * Muted looping video that only downloads and plays while it is on screen,
 * and stays on its poster frame for visitors who prefer reduced motion.
 */
export const InViewVideo: React.FC<InViewVideoProps> = (props) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.05 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" {...props} />;
};

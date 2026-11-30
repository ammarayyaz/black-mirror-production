// The films selected for the site. Used by the Films carousel and the camera intro.

export interface Work {
  id: string;
  client: string;
  title: string;
  subtitle: string;
  still: string;
  videoSrc: string;
}

/**
 * Web-optimised encodes of the Green View DVC (original master was 94 MB at
 * 20 Mbps, too heavy for phones). Phones / small tablets and data-saver users
 * get the 720p file (8 MB); everyone else gets 1080p (20 MB).
 */
const prefersLightVideo = (() => {
  if (typeof window === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia('(max-width: 900px)').matches || !!conn?.saveData;
})();

export const FILM_SRC = prefersLightVideo ? '/media/gvfh-dvc-720.mp4' : '/media/gvfh-dvc-1080.mp4';

export const WORKS: Work[] = [
  { id: 'expanse', client: 'Green View Farm House', title: 'Architectural Expanse', subtitle: 'Estate grounds & façade', still: '/media/project-still-1.jpg', videoSrc: FILM_SRC },
  { id: 'living', client: 'Green View Farm House', title: 'Convergence & Living', subtitle: 'Amenities & poolside', still: '/media/project-still-2.jpg', videoSrc: FILM_SRC },
  { id: 'twilight', client: 'Green View Farm House', title: 'Twilight Serenity', subtitle: 'Golden hour atmosphere', still: '/media/project-still-3.jpg', videoSrc: FILM_SRC },
  { id: 'master-suite', client: 'Green View Farm House', title: 'Master Bedroom Suite', subtitle: 'Interiors & hospitality', still: '/media/project-still-4.jpg', videoSrc: FILM_SRC },
  { id: 'poolside', client: 'Green View Farm House', title: 'Poolside Lifestyle', subtitle: 'Leisure & summer retreat', still: '/media/project-still-5.jpg', videoSrc: FILM_SRC },
  { id: 'identity', client: 'Green View Farm House', title: 'Brand Identity Film', subtitle: 'Pool · living · green spaces', still: '/media/project-still-6.jpg', videoSrc: FILM_SRC },
];

/** Frames from the Green View shoot (06_Post Production/DVC/Assets), web-sized. */
export const SHOOT_FRAMES = [
  '/media/shots/shot-01.jpg',
  '/media/shots/shot-02.jpg',
  '/media/shots/shot-03.jpg',
  '/media/shots/shot-04.jpg',
  '/media/shots/shot-05.jpg',
  '/media/shots/shot-06.jpg',
  '/media/shots/shot-07.jpg',
  '/media/shots/shot-08.jpg',
];

import React, { useEffect, useRef, useState } from 'react';
import { createScope, createTimeline, onScroll, stagger, svg, utils } from 'animejs';
import { SHOOT_FRAMES, WORKS } from '../../data/works';
import {
  BODY_BUTTONS,
  BODY_DETAILS,
  CAMERA_BOUNDS,
  CAMERA_PARTS,
  LENS_FRONT,
  LENS_GLASS_RINGS,
  irisPath,
  irisSeams,
} from './cameraGeometry';
import '../../styles/camera-intro.css';

/**
 * Scroll-driven landing intro (prototype v2).
 *
 *  1. A 3/4-view cinema camera draws itself in line, then fills in with shading.
 *  2. A slow push into the lens; the front view shows real glass and an iris
 *     that opens to reveal the first shot.
 *  3. Full-screen shoot frames with slow cuts and a slow zoom, plus a film strip.
 *  4. The last shot shrinks into the centre card and the selected works fly out
 *     one by one into the stacked carousel layout.
 */

const IRIS_OUTER = 360;

// Final carousel-stack positions for the ending, by work index.
// offset 0 = centre; +/-1 and +/-2 fan out; 3 sits hidden behind the centre.
const STACK: { offset: number; shift: string; scale: number; opacity: number; z: number }[] = [
  { offset: 0, shift: '0%', scale: 1, opacity: 1, z: 10 },
  { offset: 1, shift: '34%', scale: 0.86, opacity: 0.9, z: 9 },
  { offset: 2, shift: '62%', scale: 0.72, opacity: 0.65, z: 8 },
  { offset: 3, shift: '0%', scale: 0.6, opacity: 0, z: 1 },
  { offset: -2, shift: '-62%', scale: 0.72, opacity: 0.65, z: 8 },
  { offset: -1, shift: '-34%', scale: 0.86, opacity: 0.9, z: 9 },
];

const timecode = (frames: number) => {
  const f = Math.floor(frames);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:00:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
};

const { minX, minY, w: VB_W, h: VB_H } = CAMERA_BOUNDS;

const CameraDrawing: React.FC = () => (
  <svg
    className="ci-camera"
    viewBox={`${minX} ${minY} ${VB_W} ${VB_H}`}
    style={{
      // Zoom pivots on the lens front so the push-in lands inside the lens.
      transformOrigin: `${((LENS_FRONT[0] - minX) / VB_W) * 100}% ${((LENS_FRONT[1] - minY) / VB_H) * 100}%`,
    }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ciFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#34343a" />
        <stop offset="1" stopColor="#1b1b1f" />
      </linearGradient>
      <linearGradient id="ciTop" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#55555d" />
        <stop offset="1" stopColor="#3a3a41" />
      </linearGradient>
      <linearGradient id="ciSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a2a2f" />
        <stop offset="1" stopColor="#141417" />
      </linearGradient>
      <linearGradient id="ciCyl" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a5a62" />
        <stop offset="0.35" stopColor="#2e2e34" />
        <stop offset="1" stopColor="#121214" />
      </linearGradient>
      <linearGradient id="ciCap" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4a4a52" />
        <stop offset="1" stopColor="#202024" />
      </linearGradient>
      <radialGradient id="ciGlassCap" cx="0.42" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#1e2a44" />
        <stop offset="0.55" stopColor="#0d1322" />
        <stop offset="0.8" stopColor="#3b2a5a" />
        <stop offset="1" stopColor="#0a0c12" />
      </radialGradient>
    </defs>

    {CAMERA_PARTS.map((part, i) => (
      <g key={i} className="ci-part">
        {part.map((f, j) => (
          <path key={j} className={`ci-face ci-face--${f.shade}`} d={f.d} />
        ))}
        {part.map((f, j) => (f.edge ? <path key={`e${j}`} className="ci-edge ci-draw" d={f.d} /> : null))}
      </g>
    ))}

    {/* Body details on the front face */}
    {BODY_DETAILS.map((d, i) => (
      <path key={`d${i}`} className="ci-edge ci-edge--thin ci-draw" d={d} />
    ))}
    {BODY_BUTTONS.map(([cx, cy], i) => (
      <circle key={`b${i}`} className="ci-edge ci-edge--thin ci-draw" cx={cx} cy={cy} r="8" />
    ))}

    {/* Glass rings on the lens front */}
    {LENS_GLASS_RINGS.map((d, i) => (
      <path key={`g${i}`} className="ci-edge ci-edge--glass ci-draw" d={d} />
    ))}
  </svg>
);

/** Lens front view: barrel, coated glass and an iris that opens. */
const LensFront: React.FC = () => (
  <svg className="ci-lens" viewBox="-640 -640 1280 1280" aria-hidden="true">
    <defs>
      <linearGradient id="ciMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5a5a62" />
        <stop offset="0.45" stopColor="#1c1c20" />
        <stop offset="0.7" stopColor="#3c3c43" />
        <stop offset="1" stopColor="#121214" />
      </linearGradient>
      <radialGradient id="ciGlass" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#05070c" stopOpacity="0" />
        <stop offset="0.7" stopColor="#0b1222" stopOpacity="0.35" />
        <stop offset="0.9" stopColor="#1d2a48" stopOpacity="0.85" />
        <stop offset="1" stopColor="#070910" />
      </radialGradient>
      <linearGradient id="ciCoat" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8b5cf6" />
        <stop offset="0.5" stopColor="#22c55e" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="ciBlade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2c2c31" />
        <stop offset="1" stopColor="#0e0e10" />
      </linearGradient>
    </defs>

    {/* Darkness around the lens */}
    <path
      className="ci-lens-mask"
      fillRule="evenodd"
      d="M-4000 -4000 H4000 V4000 H-4000 Z M480 0 A480 480 0 1 0 -480 0 A480 480 0 1 0 480 0 Z"
    />
    {/* Barrel rings */}
    <circle r="470" fill="none" stroke="url(#ciMetal)" strokeWidth="40" />
    <circle r="446" fill="none" stroke="#0c0c0e" strokeWidth="6" />
    <g className="ci-lens-ticks">
      {Array.from({ length: 72 }, (_, i) => {
        const a = (i / 72) * Math.PI * 2;
        const r1 = 452;
        const r2 = i % 6 === 0 ? 470 : 462;
        return (
          <line
            key={i}
            x1={r1 * Math.cos(a)}
            y1={r1 * Math.sin(a)}
            x2={r2 * Math.cos(a)}
            y2={r2 * Math.sin(a)}
          />
        );
      })}
    </g>
    <circle r="430" fill="none" stroke="url(#ciMetal)" strokeWidth="34" />

    {/* Iris blades (opening is see-through to the shot behind) */}
    <path className="ci-iris" fillRule="evenodd" fill="url(#ciBlade)" d={irisPath(2, IRIS_OUTER)} />
    <path className="ci-iris-seams" d={irisSeams(2, IRIS_OUTER)} />

    {/* Glass on top: tint, coating reflections, highlight */}
    <circle r="412" fill="url(#ciGlass)" />
    <path className="ci-coat" d="M-300 -250 A390 390 0 0 1 260 -290" />
    <path className="ci-coat ci-coat--2" d="M330 180 A380 380 0 0 1 -120 360" />
    <ellipse cx="-150" cy="-190" rx="120" ry="60" transform="rotate(-35 -150 -190)" className="ci-glint" />
  </svg>
);

export const CameraIntro: React.FC<{ onOpenFilms?: () => void }> = ({ onOpenFilms }) => {
  const rootRef = useRef<HTMLElement>(null);
  const [build, setBuild] = useState(0);

  useEffect(() => {
    let t = 0;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => setBuild((b) => b + 1), 250);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const scope = createScope({ root }).add(() => {
      const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
      const stage = q('.ci-stage');
      const camera = q<SVGSVGElement>('.ci-camera');
      const iris = q<SVGPathElement>('.ci-iris');
      const seams = q<SVGPathElement>('.ci-iris-seams');
      const tc = q('.ci-tc');
      const strip = q('.ci-strip-track');
      const thumbs = Array.from(root.querySelectorAll<HTMLElement>('.ci-thumb'));
      const shots = Array.from(root.querySelectorAll<HTMLElement>('.ci-full-shot'));
      const cards = Array.from(root.querySelectorAll<HTMLElement>('.ci-card'));
      const centre = cards[0];

      // --- Measurements -------------------------------------------------
      const stageR = stage.getBoundingClientRect();
      const camR = camera.getBoundingClientRect();
      // Lens front point on screen, and how far to move it to the centre.
      const lensX = camR.left + ((LENS_FRONT[0] - minX) / VB_W) * camR.width;
      const lensY = camR.top + ((LENS_FRONT[1] - minY) / VB_H) * camR.height;
      const pushX = stageR.left + stageR.width / 2 - lensX;
      const pushY = stageR.top + stageR.height / 2 - lensY;
      // Centre card rectangle as an inset() of the stage, for the shrink.
      const cR = centre.getBoundingClientRect();
      const inset = {
        t: cR.top - stageR.top,
        r: stageR.right - cR.right,
        b: stageR.bottom - cR.bottom,
        l: cR.left - stageR.left,
      };
      // Film strip: offset that centres thumbnail i.
      const stripCenter = (i: number) => {
        const th = thumbs[i];
        return stageR.width / 2 - (th.offsetLeft + th.offsetWidth / 2);
      };

      const edges = svg.createDrawable(root.querySelectorAll('.ci-camera .ci-draw'));
      utils.set(edges, { draw: '0 0' });

      const iris$ = { open: 2 };
      const counter = { f: 0 };
      const SHOTS_START = 7800;
      const SEG = 600;
      const SHOTS_END = SHOTS_START + (SHOOT_FRAMES.length - 1) * SEG;

      const scroller = onScroll({ target: root, enter: 'start start', leave: 'end end', sync: 0.2 });
      const tl = createTimeline({ defaults: { ease: 'linear' }, autoplay: scroller });

      tl
        // 1. Camera: line drawing, then shading
        .add('.ci-head-1', { opacity: [0, 1], translateY: [24, 0], duration: 500, ease: 'outQuad' }, 0)
        .add('.ci-scrollhint', { opacity: [1, 0], duration: 400 }, 300)
        .add(edges, { draw: ['0 0', '0 1'], duration: 900, delay: stagger(22), ease: 'inOutSine' }, 100)
        .add('.ci-face', { opacity: [0, 1], duration: 700, delay: stagger(18), ease: 'outQuad' }, 2000)
        .add('.ci-edge', { opacity: [1, 0.35], duration: 700 }, 2600)
        .add(camera, { scale: [0.94, 1], duration: 3600, ease: 'outSine' }, 0)

        // 2. Slow push into the lens, then the iris opens on the first shot
        .add('.ci-head-1', { opacity: 0, translateY: -24, duration: 400 }, 3500)
        .add('.ci-head-2', { opacity: [0, 1], translateY: [24, 0], duration: 500, ease: 'outQuad' }, 3900)
        .add('.ci-head-2', { opacity: 0, duration: 400 }, 5100)
        .add(camera, {
          translateX: [0, pushX],
          translateY: [0, pushY],
          scale: [1, 14],
          duration: 1800,
          ease: 'inOutCubic',
        }, 3700)
        .add('.ci-lens', { opacity: [0, 1], scale: [0.55, 1], duration: 600, ease: 'outQuad' }, 5000)
        .add(camera, { opacity: 0, duration: 300 }, 5300)
        .add(shots[0], { opacity: [0, 1], duration: 10 }, 5600)
        .add(iris$, {
          open: [2, IRIS_OUTER],
          duration: 1300,
          ease: 'inOutSine',
          onUpdate: () => {
            iris.setAttribute('d', irisPath(iris$.open, IRIS_OUTER));
            seams.setAttribute('d', irisSeams(iris$.open, IRIS_OUTER));
          },
        }, 5700)
        .add('.ci-lens', { scale: 3.4, opacity: 0, duration: 800, ease: 'inQuad' }, 6900)

        // 3. Full-screen shots, slow cuts + slow zoom, film strip
        .add('.ci-hud', { opacity: [0, 1], duration: 400 }, 7300)
        .add('.ci-strip', { opacity: [0, 1], translateY: [40, 0], duration: 500, ease: 'outQuad' }, 7300)
        .add('.ci-head-3', { opacity: [0, 1], translateY: [24, 0], duration: 500, ease: 'outQuad' }, 7500)
        .add('.ci-head-3', { opacity: 0, duration: 400 }, 9600)
        .add(shots[0], { scale: [1.0, 1.1], duration: 2800 }, 5600)
        .add(strip, { translateX: [stripCenter(0), stripCenter(shots.length - 1)], duration: SHOTS_END - SHOTS_START + 400 }, SHOTS_START - 200);

      shots.slice(1).forEach((shot, k) => {
        const at = SHOTS_START + k * SEG;
        tl.add(shot, { opacity: [0, 1], duration: 500, ease: 'inOutSine' }, at);
        tl.add(shot, { scale: [1.0, 1.1], duration: SEG * 2.4 }, at);
      });

      tl.add(counter, {
        f: 24 * 26,
        duration: SHOTS_END - 7300 + 600,
        onUpdate: () => {
          tc.textContent = timecode(counter.f);
          const t = tl.currentTime;
          const idx = t < SHOTS_START ? 0 : Math.min(shots.length - 1, 1 + Math.floor((t - SHOTS_START) / SEG));
          thumbs.forEach((th, i) => th.classList.toggle('is-current', i === idx));
        },
      }, 7300);

      // 4. Shrink the last shot into the centre card; the works fly out one by one
      const END = SHOTS_END + 500;
      tl
        .add('.ci-hud', { opacity: 0, duration: 300 }, END)
        .add('.ci-strip', { opacity: 0, translateY: 40, duration: 400 }, END)
        .add('.ci-full', {
          clipPath: ['inset(0px 0px 0px 0px round 0px)', `inset(${inset.t}px ${inset.r}px ${inset.b}px ${inset.l}px round 24px)`],
          duration: 900,
          ease: 'inOutCubic',
        }, END + 200)
        .add(centre, { opacity: [0, 1], duration: 300 }, END + 1000)
        .add('.ci-full', { opacity: 0, duration: 300 }, END + 1150);

      // Fly order: right, left, far right, far left (index 3 stays hidden).
      [1, 5, 2, 4].forEach((wi, k) => {
        const s = STACK[wi];
        tl.add(cards[wi], {
          opacity: [0, s.opacity],
          translateX: ['0%', s.shift],
          scale: [0.5, s.scale],
          duration: 700,
          ease: 'outCubic',
        }, END + 1300 + k * 220);
      });

      tl
        .add('.ci-card-caption', { opacity: [0, 1], duration: 400 }, END + 1500)
        .add('.ci-head-4', { opacity: [0, 1], translateY: [24, 0], duration: 500, ease: 'outQuad' }, END + 1700)
        .add('.ci-cta', { opacity: [0, 1], translateY: [16, 0], duration: 400, ease: 'outQuad' }, END + 2000)
        .add({ duration: 500 }, END + 2500);

      if (import.meta.env.DEV) Object.assign(window as object, { __ciTimeline: tl, __ciScroll: scroller });
    });

    return () => scope.revert();
  }, [build]);

  return (
    <section ref={rootRef} className="ci-root" aria-label="Black Mirror Production: from camera to selected works">
      <div className="ci-stage">
        <div className="ci-grid" aria-hidden="true" />

        <div className="ci-head ci-head-1">
          <span className="ci-kicker">Black Mirror Production</span>
          {/* h2: the hero's "BLACK MIRROR" stays the page's only h1 */}
          <h2 className="ci-title">Every film starts with a plan.</h2>
        </div>
        <div className="ci-head ci-head-2 ci-head--center">
          <h2 className="ci-title">Then we look closer.</h2>
        </div>

        <div className="ci-scrollhint" aria-hidden="true">
          <span>Scroll</span>
          <span className="ci-scrollhint-line" />
        </div>

        {/* Full-screen shots (behind the lens, revealed by the iris) */}
        <div className="ci-full" aria-hidden="true">
          {SHOOT_FRAMES.map((src, i) => (
            <img key={src} className="ci-full-shot" src={src} alt={`Green View Farm House shoot, frame ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
          ))}
          <div className="ci-full-shade" />
        </div>

        <CameraDrawing />
        <LensFront />

        <div className="ci-head ci-head-3 ci-head--center ci-head--subtitle">
          <span className="ci-kicker">Green View Farm House · DVC</span>
          <h2 className="ci-title">Real shots. Real clients.</h2>
        </div>

        {/* Minimal HUD */}
        <div className="ci-hud" aria-hidden="true">
          <span className="ci-rec"><i /> REC</span>
          <span className="ci-tc">00:00:00:00</span>
        </div>

        {/* Film strip */}
        <div className="ci-strip" aria-hidden="true">
          <div className="ci-strip-track">
            {SHOOT_FRAMES.map((src, i) => (
              <span key={src} className="ci-thumb">
                <img src={src} alt={`Frame ${i + 1} thumbnail`} loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>

        {/* Ending: works in the stacked carousel layout */}
        <div className="ci-end">
          <div className="ci-head ci-head-4">
            <span className="ci-kicker">Selected Works</span>
            <h2 className="ci-title">The films we chose to show you.</h2>
          </div>
          <div className="ci-cards">
            {WORKS.map((w, i) => (
              <figure
                key={w.id}
                className={`ci-card ${i === 0 ? 'ci-card--centre' : ''}`}
                style={{ zIndex: STACK[i].z }}
              >
                {/* eager: they sit at opacity 0 until the end, which can stall lazy loading */}
                <img src={w.still} alt={w.title} loading="eager" decoding="async" />
                {i === 0 && (
                  <figcaption className="ci-card-caption">
                    <span className="ci-card-title">{w.title}</span>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
          <div className="ci-cta">
            <button type="button" className="primary-editorial-btn" onClick={onOpenFilms}>
              <span>Explore the films</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

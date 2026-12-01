import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Spring-driven morph for the header "notch" (Dynamic Island style).
 *
 * The header's own layout switches instantly between states. What the eye
 * sees is animated separately, with transforms only, so no frame needs a
 * relayout of the page:
 *  - the backdrop "shell" springs its width/height towards the header's new
 *    size and stretches a little with speed, like a rubbery pill;
 *  - each piece of content (logo, nav, buttons) is FLIP'd: it starts where it
 *    was on screen and springs to its new place, buttons stretching their pill
 *    with the icon counter-scaled so it never distorts.
 * Springs keep their velocity when interrupted, so scrolling back mid-morph
 * reverses smoothly instead of restarting.
 */

type Item = {
  el: HTMLElement;
  cx: number; // last layout centre (without our transform)
  cy: number;
  w: number; // last layout width
  dx: number; vx: number;
  dy: number; vy: number;
  sx: number; vsx: number;
};

const STIFFNESS = 280;
const DAMPING = 14; // ~0.42 damping ratio: a lively, rubbery double bounce
const RM_STIFFNESS = 700;
const RM_DAMPING = 53; // critically damped for reduced motion

export function useNotchMorph(
  headerRef: React.RefObject<HTMLElement | null>,
  shellRef: React.RefObject<HTMLElement | null>,
) {
  const items = useRef(new Map<HTMLElement, Item>());
  const shell = useRef({ w: 0, h: 0, vw: 0, vh: 0, tw: 0, th: 0, ready: false });
  const raf = useRef(0);
  const last = useRef(0);

  const tracked = (header: HTMLElement) =>
    Array.from(
      header.querySelectorAll<HTMLElement>(
        '.site-header-logo, .site-header-nav, .frame-header-right > *',
      ),
    ).filter((el) => el.offsetParent !== null);

  const apply = () => {
    const s = shell.current;
    const shellEl = shellRef.current;
    if (shellEl) {
      // Stretch: the faster the width changes, the deeper the pill hangs.
      const stretch = Math.min(Math.abs(s.vw) * 0.006, 10);
      shellEl.style.width = `${s.w}px`;
      shellEl.style.height = `${s.h + stretch}px`;
    }
    items.current.forEach((it) => {
      const still = Math.abs(it.dx) < 0.05 && Math.abs(it.dy) < 0.05 && Math.abs(it.sx - 1) < 0.001;
      it.el.style.transform = still ? '' : `translate3d(${it.dx}px, ${it.dy}px, 0) scaleX(${it.sx})`;
      const inv = still ? '' : `scaleX(${1 / it.sx})`;
      if (it.el.classList.contains('frame-action-btn') || it.el.classList.contains('frame-inquire-pill')) {
        for (const child of Array.from(it.el.children) as HTMLElement[]) child.style.transform = inv;
      }
    });
  };

  const step = (now: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const k = reduce ? RM_STIFFNESS : STIFFNESS;
    const c = reduce ? RM_DAMPING : DAMPING;
    let dt = Math.min((now - last.current) / 1000, 1 / 30);
    last.current = now;
    let moving = false;

    // Fixed sub-steps keep the integration stable on slow frames.
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      dt -= h;
      const s = shell.current;
      s.vw += (-k * (s.w - s.tw) - c * s.vw) * h;
      s.w += s.vw * h;
      s.vh += (-k * (s.h - s.th) - c * s.vh) * h;
      s.h += s.vh * h;
      items.current.forEach((it) => {
        it.vx += (-k * it.dx - c * it.vx) * h;
        it.dx += it.vx * h;
        it.vy += (-k * it.dy - c * it.vy) * h;
        it.dy += it.vy * h;
        it.vsx += (-k * (it.sx - 1) - c * it.vsx) * h;
        it.sx += it.vsx * h;
      });
    }

    const s = shell.current;
    if (Math.abs(s.w - s.tw) > 0.1 || Math.abs(s.vw) > 1 || Math.abs(s.h - s.th) > 0.1 || Math.abs(s.vh) > 1) moving = true;
    else { s.w = s.tw; s.h = s.th; s.vw = s.vh = 0; }
    items.current.forEach((it) => {
      if (Math.abs(it.dx) > 0.1 || Math.abs(it.vx) > 1 || Math.abs(it.dy) > 0.1 || Math.abs(it.vy) > 1 || Math.abs(it.sx - 1) > 0.002 || Math.abs(it.vsx) > 0.01) moving = true;
      else { it.dx = it.dy = it.vx = it.vy = it.vsx = 0; it.sx = 1; }
    });

    apply();
    raf.current = moving ? requestAnimationFrame(step) : 0;
  };

  const measure = (animate: boolean) => {
    const header = headerRef.current;
    if (!header) return;
    const s = shell.current;
    s.tw = header.offsetWidth;
    s.th = header.offsetHeight;
    if (!s.ready || !animate) {
      s.w = s.tw; s.h = s.th; s.vw = s.vh = 0; s.ready = true;
    }

    const seen = new Set<HTMLElement>();
    for (const el of tracked(header)) {
      seen.add(el);
      const r = el.getBoundingClientRect();
      const prev = items.current.get(el);
      const w = el.offsetWidth || 1;
      const cx = r.left + r.width / 2 - (prev?.dx ?? 0);
      const cy = r.top + r.height / 2 - (prev?.dy ?? 0);
      if (!prev || !animate) {
        items.current.set(el, { el, cx, cy, w, dx: 0, vx: 0, dy: 0, vy: 0, sx: 1, vsx: 0 });
        continue;
      }
      // Keep it where it is on screen, then let the spring carry it home.
      prev.dx += prev.cx - cx;
      prev.dy += prev.cy - cy;
      prev.sx = (prev.w * prev.sx) / w;
      prev.cx = cx; prev.cy = cy; prev.w = w;
    }
    items.current.forEach((_it, el) => {
      if (!seen.has(el)) {
        el.style.transform = '';
        items.current.delete(el);
      }
    });

    if (!animate) {
      apply();
      return;
    }
    if (!raf.current) {
      last.current = performance.now();
      raf.current = requestAnimationFrame(step);
    }
  };

  // After every render: if the layout moved, spring from the old picture.
  useLayoutEffect(() => {
    measure(true);
  });

  useEffect(() => {
    const onResize = () => measure(false);
    window.addEventListener('resize', onResize);
    // Late font/logo loads shift the layout without a render: resync quietly.
    document.fonts?.ready.then(onResize);
    window.addEventListener('load', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

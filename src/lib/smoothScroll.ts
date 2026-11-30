/**
 * Animated scroll to a section, offset for the fixed header.
 *
 * Runs its own eased animation instead of relying on CSS `scroll-behavior`,
 * which browsers switch off when the OS "reduce animations" setting is on
 * (common on Windows), making menu links jump instead of glide.
 */
let activeFrame = 0;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const HEADER_OFFSET = 80;

export function smoothScrollToY(targetY: number) {
  cancelAnimationFrame(activeFrame);
  const startY = window.scrollY;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  const endY = Math.max(0, Math.min(targetY, maxY));
  const distance = endY - startY;
  if (Math.abs(distance) < 2) return;

  // Longer trips take a little longer, within sensible bounds.
  const duration = Math.min(1100, Math.max(450, Math.abs(distance) * 0.45));
  const start = performance.now();

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo({ top: startY + distance * easeInOutCubic(t), behavior: 'instant' as ScrollBehavior });
    if (t < 1) activeFrame = requestAnimationFrame(step);
  };
  activeFrame = requestAnimationFrame(step);

  // Let the visitor take over: any wheel / touch input cancels the animation.
  const cancel = () => {
    cancelAnimationFrame(activeFrame);
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
  };
  window.addEventListener('wheel', cancel, { passive: true, once: true });
  window.addEventListener('touchstart', cancel, { passive: true, once: true });
}

export function smoothScrollToId(id: string, updateHash = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  smoothScrollToY(y);
  if (updateHash) history.replaceState(history.state, '', `#${id}`);
  return true;
}

import { useEffect, useRef } from "react";

/**
 * An endless row that drifts on its own but is a real scroller, so a finger can swipe it
 * either way. The row must hold its items twice (two copies) for the seamless loop.
 * Drifting pauses while touched (and ~2.5s after), while hovered, or while `paused`.
 * `secondsPerCopy` is how long one full copy takes to drift past.
 */
export function useDriftScroll<T extends HTMLElement>(secondsPerCopy: number, paused = false) {
  const ref = useRef<T>(null);
  const holdUntil = useRef(0);
  const hovering = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || secondsPerCopy <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const half = el.scrollWidth / 2; // one copy of the list
      const busy = hovering.current || now < holdUntil.current || paused;
      if (busy) {
        pos = el.scrollLeft;
      } else if (half > 0) {
        pos += (half / secondsPerCopy) * (dt / 1000);
        el.scrollLeft = pos;
      }
      // Seamless loop in both directions
      if (half > 0 && el.scrollLeft >= half) {
        pos = el.scrollLeft - half;
        el.scrollLeft = pos;
      } else if (half > 0 && el.scrollLeft <= 0 && busy) {
        pos = el.scrollLeft + half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [secondsPerCopy, paused]);

  const hold = () => {
    holdUntil.current = performance.now() + 2500;
  };
  /** Spread these on the scrolling element. */
  const handlers = {
    onTouchStart: hold,
    onTouchMove: hold,
    onTouchEnd: hold,
    onWheel: hold,
    onMouseEnter: () => (hovering.current = true),
    onMouseLeave: () => (hovering.current = false),
  };
  return { ref, handlers };
}

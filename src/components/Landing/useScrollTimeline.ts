"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Milliseconds since the element scrolled into view, counting up to `duration` and then stopping.
 *
 * It starts at `duration`, the finished state, so the server HTML, people who prefer reduced motion
 * and browsers without IntersectionObserver all see the end result. After hydration it rewinds to 0
 * and plays once the element is on screen.
 */
export function useScrollTimeline<T extends Element>(duration: number, threshold = 0.45) {
  const ref = useRef<T>(null);
  const [t, setT] = useState(duration);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setT(0);
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = Math.min(now - start, duration);
      setT(elapsed);
      if (elapsed < duration) raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        raf = requestAnimationFrame(tick);
      },
      { threshold }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duration, threshold]);

  return [ref, t] as const;
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

/** How much of `text` is typed by time `t`, starting at `from`, one character every `every` ms. */
export const typed = (text: string, t: number, from: number, every = 70) =>
  text.slice(0, Math.max(0, Math.floor((t - from) / every)));

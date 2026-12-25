"use client";

import { useEffect, useState } from "react";

interface StickyDayLabelProps {
  scrollElement: HTMLElement | null;
  headers: { key: string; label: string; top: number }[];
  headerHeight: number;
}

const CHIP_BOTTOM = 48; // where the chip ends, measured from the top of the grid viewport
const HIDE_AFTER_MS = 1200;

/**
 * A floating date chip for the day being scrolled through, once its own heading has
 * scrolled away. The next heading pushes it up as it arrives. Fades out when scrolling stops.
 */
const StickyDayLabel: React.FC<StickyDayLabelProps> = ({
  scrollElement,
  headers,
  headerHeight,
}) => {
  const [chip, setChip] = useState<{ label: string; shift: number } | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    if (!scrollElement) return;
    let frame = 0;
    let idleTimer = 0;

    const update = () => {
      frame = 0;
      const scrollTop = scrollElement.scrollTop;

      // Last day whose heading text has scrolled out of view
      let index = -1;
      for (let i = 0; i < headers.length; i++) {
        if (headers[i].top + headerHeight - 12 <= scrollTop) index = i;
        else break;
      }

      if (index < 0) {
        setChip(null);
        return;
      }
      const next = headers[index + 1];
      const shift = next ? Math.min(0, Math.round(next.top - scrollTop - CHIP_BOTTOM)) : 0;
      const label = headers[index].label;
      setChip((prev) => (prev?.label === label && prev.shift === shift ? prev : { label, shift }));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      setIsScrolling(true);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIsScrolling(false), HIDE_AFTER_MS);
    };

    update();
    scrollElement.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scrollElement.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
    };
  }, [scrollElement, headers, headerHeight]);

  if (!chip) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-3 top-2 z-10 transition-opacity duration-300 sm:left-6 ${
        isScrolling ? "opacity-100" : "opacity-0"
      }`}
      style={{ transform: `translateY(${chip.shift}px)` }}
    >
      <span className="inline-flex h-8 items-center rounded-full border border-foreground/10 bg-panel/85 px-3.5 text-sm font-medium text-foreground shadow-lg shadow-black/30 backdrop-blur-md">
        {chip.label}
      </span>
    </div>
  );
};

export default StickyDayLabel;

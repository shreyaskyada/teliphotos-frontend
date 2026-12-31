"use client";

import { Check, ChevronLeft, ChevronRight, MousePointerClick, Upload, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { DEMO_PHOTOS } from "./demoPhotos";

// Same shape the app uses: photos grouped by day, each row filling the width
const DAYS = [
  { label: "Today", rows: [[0, 1, 2], [3, 4, 5]] },
  { label: "Yesterday", rows: [[6, 7]] },
];

const CHANNELS = ["Trips", "Family", "Phone backup"];

export function HeroGallery() {
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const selecting = selected.size > 0;

  const toggle = (i: number) => {
    setTouched(true);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="relative isolate">
      {/* Ambient light from the photos themselves, like a TV's ambient mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[6%] -top-[8%] bottom-[12%] -z-10 grid grid-cols-3 opacity-[0.38] blur-[90px] saturate-[1.6]"
      >
        {[0, 1, 2, 4, 3, 7].map((i) => (
          <div key={i} className="relative">
            <Image src={DEMO_PHOTOS[i].src} alt="" fill sizes="160px" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-shell shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/[0.03]">
        {/* App bar */}
        <div className="flex h-12 items-center justify-between px-4" aria-hidden="true">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={20} height={20} className="h-5 w-5 rounded-[5px]" />
            <span className="text-[13px] font-semibold tracking-tight">Telephotos</span>
          </div>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground/[0.08] text-foreground/60">
            <User className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="hidden w-44 shrink-0 px-3 pb-3 md:block" aria-hidden="true">
            <p className="px-2 pb-2 pt-1 text-[10px] font-medium uppercase tracking-[0.08em] text-foreground/40">
              Channels
            </p>
            {CHANNELS.map((name, i) => (
              <div
                key={name}
                className={`flex h-8 items-center gap-2 rounded-lg px-1.5 text-[13px] ${
                  i === 0 ? "bg-foreground/[0.08] font-medium text-foreground" : "text-foreground/55"
                }`}
              >
                <span
                  className={`grid h-5 w-5 place-items-center rounded-[6px] text-[9px] font-semibold ${
                    i === 0 ? "bg-primary text-primary-foreground" : "bg-foreground/[0.07] text-foreground/60"
                  }`}
                >
                  {name[0]}
                </span>
                {name}
              </div>
            ))}
          </div>

          {/* Panel */}
          <div className="min-w-0 flex-1 border-t border-foreground/[0.06] bg-panel md:mb-2 md:mr-2 md:rounded-[14px] md:border">
            <div
              className={`flex h-14 items-center justify-between px-3 transition-colors duration-300 sm:px-4 ${
                selecting ? "bg-primary/[0.08]" : ""
              }`}
            >
              {selecting ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelected(new Set())}
                    aria-label="Clear selection"
                    className="grid h-8 w-8 place-items-center rounded-full text-foreground/70 transition-colors hover:bg-foreground/[0.08]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-semibold tabular-nums" aria-live="polite">
                    {selected.size} selected
                  </span>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold leading-tight">Trips</p>
                  <p className="text-[11px] text-foreground/50">{DEMO_PHOTOS.length} photos</p>
                </div>
              )}
              <Link
                href="/login"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-xs font-medium text-background transition-colors hover:bg-foreground/90"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Upload
              </Link>
            </div>

            <div className="px-2 pb-2 sm:px-4 sm:pb-4">
              {DAYS.map((day) => (
                <div key={day.label}>
                  <p className="px-1 pb-2 pt-1 text-xs font-medium text-foreground/75">{day.label}</p>
                  <div className="space-y-1 pb-3">
                    {day.rows.map((row, r) => (
                      <div key={r} className="flex gap-1">
                        {row.map((i) => (
                          <DemoTile
                            key={i}
                            index={i}
                            selected={selected.has(i)}
                            selecting={selecting}
                            onOpen={() => {
                              setTouched(true);
                              if (selecting) toggle(i);
                              else setOpen(i);
                            }}
                            onToggle={() => toggle(i)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p
        className={`mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-foreground/[0.08] bg-shell/80 px-3.5 py-1.5 text-[13px] text-foreground/60 backdrop-blur transition-opacity duration-500 ${
          touched ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={touched}
      >
        <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        Go ahead: open a photo, or tick a few. This is how the gallery works.
      </p>

      {open !== null && <DemoViewer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  );
}

function DemoTile({
  index,
  selected,
  selecting,
  onOpen,
  onToggle,
}: {
  index: number;
  selected: boolean;
  selecting: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  const photo = DEMO_PHOTOS[index];
  const aspect = photo.w / photo.h;
  return (
    // flex-grow ∝ aspect ratio + fixed aspect ratio = every tile in the row gets the same height
    <div
      className={`group relative rounded-[6px] transition-colors duration-200 ${selected ? "bg-primary/[0.18]" : ""}`}
      style={{ flex: `${aspect} 1 0%`, aspectRatio: aspect }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={selecting ? `Select: ${photo.alt}` : `Open: ${photo.alt}`}
        className={`relative block h-full w-full overflow-hidden rounded-[6px] bg-foreground/[0.05] transition-transform duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          selected ? "scale-[0.86]" : ""
        }`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 45vw, 30vw"
          priority={index < 3}
          className="develop object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ "--delay": `${150 + index * 90}ms` } as CSSProperties}
        />
        <span
          className={`pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/45 to-transparent transition-opacity ${
            selecting && !selected ? "opacity-100" : "opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          }`}
        />
      </button>
      <button
        type="button"
        onClick={onToggle}
        aria-label={selected ? `Deselect: ${photo.alt}` : `Select: ${photo.alt}`}
        aria-pressed={selected}
        className={`absolute left-0 top-0 p-1.5 transition-opacity focus-visible:opacity-100 ${
          selected || selecting ? "opacity-100" : "opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        }`}
      >
        <span
          className={`grid h-[18px] w-[18px] place-items-center rounded-full transition-colors ${
            selected ? "bg-primary text-primary-foreground" : "border-2 border-white/90 bg-black/10"
          }`}
        >
          {selected && <Check className="h-3 w-3" strokeWidth={3.5} />}
        </span>
      </button>
    </div>
  );
}

function DemoViewer({
  index,
  onClose,
  onIndex,
}: {
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const photo = DEMO_PHOTOS[index];
  const last = DEMO_PHOTOS.length - 1;
  const closeRef = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const prev = useCallback(() => onIndex(Math.max(0, index - 1)), [index, onIndex]);
  const next = useCallback(() => onIndex(Math.min(last, index + 1)), [index, last, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // Lock the page behind, move focus in, and give it back to the tile on close
  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      returnTo?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-black motion-safe:animate-[rise_0.3s_cubic-bezier(0.16,1,0.3,1)_both]"
    >
      <div className="relative z-10 flex items-center gap-2 p-2 sm:p-3">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid h-11 w-11 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="truncate text-sm text-white/90">{photo.alt}</p>
          <p className="text-xs text-white/50 tabular-nums">
            {index + 1} of {DEMO_PHOTOS.length} · {index < 6 ? "Today" : "Yesterday"}
          </p>
        </div>
      </div>

      {/* Swipe sideways to move between photos, down to close */}
      <div
        className="relative min-h-0 flex-1 touch-none select-none px-2 sm:px-16"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) next();
            else prev();
          } else if (dy > 90) onClose();
        }}
        onPointerCancel={() => (swipe.current = null)}
      >
        <div className="relative h-full w-full">
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" draggable={false} />
        </div>

        {index > 0 && (
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:grid"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        {index < last && (
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:grid"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Filmstrip */}
      <div className="flex justify-center gap-1.5 overflow-x-auto p-3 scrollbar-none sm:p-4">
        {DEMO_PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => onIndex(i)}
            aria-label={`Show photo ${i + 1}: ${p.alt}`}
            aria-current={i === index}
            className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-[6px] transition-all duration-200 sm:h-12 sm:w-12 ${
              i === index ? "ring-2 ring-white" : "opacity-45 hover:opacity-80"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="48px" className="object-cover" />
          </button>
        ))}
      </div>
      <p className="pb-3 text-center text-xs text-white/40 sm:hidden">Swipe to browse · swipe down to close</p>
    </div>,
    document.body
  );
}

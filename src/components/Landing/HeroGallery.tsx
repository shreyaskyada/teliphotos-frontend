"use client";

import { Check, ChevronLeft, ChevronRight, Upload, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type DemoPhoto = { src: string; w: number; h: number; alt: string };

const PHOTOS: DemoPhoto[] = [
  { src: "/hero/h1.jpg", w: 800, h: 531, alt: "Mountain valley at sunrise" },
  { src: "/hero/h3.jpg", w: 800, h: 1200, alt: "Waterfall in a forest" },
  { src: "/hero/h2.jpg", w: 800, h: 533, alt: "Green hills under a blue sky" },
  { src: "/hero/h4.jpg", w: 800, h: 530, alt: "Close-up of flowers" },
  { src: "/hero/h6.jpg", w: 800, h: 880, alt: "Misty hills" },
  { src: "/hero/h5.jpg", w: 800, h: 533, alt: "Hiker on a mountain ridge" },
  { src: "/hero/h7.jpg", w: 800, h: 534, alt: "Lake with mountains behind" },
  { src: "/hero/h8.jpg", w: 800, h: 533, alt: "Rocky coastline" },
];

// Same shape the app uses: photos grouped by day, each row filling the width
const DAYS = [
  { label: "Today", rows: [[0, 1, 2], [3, 4]] },
  { label: "Yesterday", rows: [[5, 6, 7]] },
];

const CHANNELS = ["Trips", "Family", "Phone backup"];

export function HeroGallery() {
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const selecting = selected.size > 0;

  const toggle = (i: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-shell shadow-2xl shadow-black/50">
        <div className="flex">
          {/* Sidebar */}
          <div className="hidden w-44 shrink-0 p-3 md:block" aria-hidden="true">
            <p className="px-2 pb-2 pt-1 text-[10px] font-medium uppercase tracking-[0.08em] text-foreground/35">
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
          <div className="m-0 min-w-0 flex-1 bg-panel md:my-2 md:mr-2 md:rounded-xl md:border md:border-foreground/[0.06]">
            <div
              className={`flex h-14 items-center justify-between px-4 transition-colors ${
                selecting ? "bg-primary/[0.07]" : ""
              }`}
            >
              {selecting ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(new Set())}
                    aria-label="Clear selection"
                    className="grid h-8 w-8 place-items-center rounded-full text-foreground/70 hover:bg-foreground/[0.06]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-semibold tabular-nums">{selected.size} selected</span>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold leading-tight">Trips</p>
                  <p className="text-[11px] text-foreground/45">8 photos</p>
                </div>
              )}
              <Link
                href="/login"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-xs font-medium text-background hover:bg-foreground/90"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Upload
              </Link>
            </div>

            <div className="px-3 pb-3 sm:px-4 sm:pb-4">
              {DAYS.map((day) => (
                <div key={day.label}>
                  <p className="pb-2 pt-1 text-xs font-medium text-foreground/75">{day.label}</p>
                  <div className="space-y-1 pb-3">
                    {day.rows.map((row, r) => (
                      <div key={r} className="flex gap-1">
                        {row.map((i) => (
                          <DemoTile
                            key={i}
                            photo={PHOTOS[i]}
                            selected={selected.has(i)}
                            selecting={selecting}
                            priority={i < 3}
                            onOpen={() => (selecting ? toggle(i) : setOpen(i))}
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

      {open !== null && <DemoViewer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  );
}

function DemoTile({
  photo,
  selected,
  selecting,
  priority,
  onOpen,
  onToggle,
}: {
  photo: DemoPhoto;
  selected: boolean;
  selecting: boolean;
  priority: boolean;
  onOpen: () => void;
  onToggle: () => void;
}) {
  const aspect = photo.w / photo.h;
  return (
    // flex-grow ∝ aspect ratio + fixed aspect ratio = every tile in the row gets the same height
    <div
      className={`group relative rounded-[6px] transition-colors ${selected ? "bg-primary/[0.18]" : ""}`}
      style={{ flex: `${aspect} 1 0%`, aspectRatio: aspect }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={selecting ? `Select: ${photo.alt}` : `Open: ${photo.alt}`}
        className={`relative block h-full w-full overflow-hidden rounded-[6px] bg-foreground/[0.05] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          selected ? "scale-[0.86]" : ""
        }`}
      >
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 45vw, 30vw" priority={priority} className="object-cover" />
        <span
          className={`pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/45 to-transparent transition-opacity ${
            selecting && !selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        />
      </button>
      <button
        type="button"
        onClick={onToggle}
        aria-label={selected ? "Deselect photo" : "Select photo"}
        aria-pressed={selected}
        className={`absolute left-0 top-0 p-1.5 transition-opacity focus-visible:opacity-100 ${
          selected || selecting ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <span
          className={`grid h-[18px] w-[18px] place-items-center rounded-full ${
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
  const photo = PHOTOS[index];
  const prev = useCallback(() => onIndex(Math.max(0, index - 1)), [index, onIndex]);
  const next = useCallback(() => onIndex(Math.min(PHOTOS.length - 1, index + 1)), [index, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, prev, next]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[100] bg-black" onClick={onClose}>
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 bg-gradient-to-b from-black/70 to-transparent p-3 sm:p-4">
        <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full text-white/85 hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
        <p className="text-sm text-white/70 tabular-nums">
          {index + 1} of {PHOTOS.length}
        </p>
      </div>
      <div className="absolute inset-0 p-4 sm:p-12" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-full w-full">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
        </div>
      </div>
      {index > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {index < PHOTOS.length - 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

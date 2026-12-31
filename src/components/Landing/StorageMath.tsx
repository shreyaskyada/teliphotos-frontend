"use client";

import { Check } from "lucide-react";
import { useState, type CSSProperties } from "react";

const STEPS = [500, 1_000, 2_500, 5_000, 10_000, 20_000, 40_000, 80_000];
const QUICK_PICKS = [0, 3, 5, 7];
// A typical phone photo (12 MP JPEG/HEIC) is roughly 2.5 to 4.5 MB
const MB_PER_PHOTO = 3.5;

const PLANS = [
  { name: "Google account", note: "free tier, shared with Gmail and Drive", gb: 15 },
  { name: "iCloud", note: "free tier", gb: 5 },
];

// A fixed locale, so the server and every browser print the same digits (no hydration mismatch)
const fmt = (n: number) => n.toLocaleString("en-US");
const formatGb = (gb: number) => (gb < 10 ? gb.toFixed(1) : fmt(Math.round(gb)));
const short = (n: number) => (n >= 1000 ? `${n / 1000}k` : String(n));

// Unfilled part of a bar: the bit of your library that wouldn't fit
const hatch: CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, hsl(var(--foreground) / 0.1) 0 2px, transparent 2px 6px)",
};

export function StorageMath() {
  const [step, setStep] = useState(4);
  const photos = STEPS[step];
  const libraryGb = (photos * MB_PER_PHOTO) / 1000;

  return (
    <div className="rounded-[28px] border border-foreground/[0.08] bg-panel p-6 shadow-2xl shadow-black/30 sm:p-9">
      <label htmlFor="photo-count" className="text-[15px] text-foreground/60">
        How many photos do you have?
      </label>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="text-5xl font-medium leading-none tracking-[-0.03em] tabular-nums sm:text-6xl">{fmt(photos)}</p>
        <p className="mb-1 rounded-full bg-foreground/[0.07] px-3 py-1 text-sm text-foreground/75 tabular-nums">
          ≈ {formatGb(libraryGb)} GB
        </p>
      </div>

      <input
        id="photo-count"
        type="range"
        min={0}
        max={STEPS.length - 1}
        step={1}
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
        aria-valuetext={`${fmt(photos)} photos, about ${formatGb(libraryGb)} gigabytes`}
        className="range mt-6"
        style={{ "--fill": `${(step / (STEPS.length - 1)) * 100}%` } as CSSProperties}
      />
      {/* Shortcuts sit under their own spot on the track (the thumb travels 12px in from each end) */}
      <div className="relative mx-3 mt-1 h-7">
        {QUICK_PICKS.map((i) => {
          const at = i / (STEPS.length - 1);
          return (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`${fmt(STEPS[i])} photos`}
              className={`absolute top-0 -translate-x-1/2 rounded-full px-2 py-1 text-xs tabular-nums transition-colors ${
                step === i ? "bg-foreground/[0.08] text-foreground" : "text-foreground/50 hover:text-foreground"
              }`}
              style={{ left: `${at * 100}%` }}
            >
              {short(STEPS[i])}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 space-y-6 border-t border-foreground/[0.07] pt-7">
        {PLANS.map((plan) => {
          const covered = Math.min(1, plan.gb / libraryGb);
          const fits = Math.floor((plan.gb * 1000) / MB_PER_PHOTO);
          const over = libraryGb - plan.gb;
          return (
            <li key={plan.name}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0">
                  <span className="text-foreground">{plan.name}</span>{" "}
                  <span className="text-foreground/50">· {plan.gb} GB {plan.note}</span>
                </span>
                <span className={`shrink-0 tabular-nums ${over > 0 ? "font-medium text-foreground" : "text-foreground/55"}`}>
                  {over > 0 ? `${formatGb(over)} GB short` : "fits"}
                </span>
              </div>
              <div className="mt-2.5 flex h-2.5 overflow-hidden rounded-full" style={hatch}>
                <div
                  className="h-full rounded-full bg-foreground/45 transition-[width] duration-500 ease-out"
                  style={{ width: `${covered * 100}%` }}
                />
              </div>
              <p className={`mt-1.5 text-xs text-foreground/50 transition-opacity ${over > 0 ? "opacity-100" : "opacity-0"}`}>
                Full at about {fmt(fits)} photos
              </p>
            </li>
          );
        })}
        <li>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0">
              <span className="font-medium text-foreground">Telephotos</span>{" "}
              <span className="text-foreground/50">· stored in your Telegram</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 font-medium text-primary">
              <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
              fits
            </span>
          </div>
          <div className="mt-2.5 h-2.5 rounded-full bg-primary" />
          <p className="mt-1.5 text-xs text-foreground/50">Telegram has no total cap. Each file can be up to 2 GB.</p>
        </li>
      </ul>

      <p className="mt-8 text-xs leading-relaxed text-foreground/50">
        Assumes about {MB_PER_PHOTO} MB per phone photo. Free tiers as published by Google and Apple;
        their paid plans add more space.
      </p>
    </div>
  );
}

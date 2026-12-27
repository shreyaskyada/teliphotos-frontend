"use client";

import { useState } from "react";

const STEPS = [500, 1_000, 2_500, 5_000, 10_000, 20_000, 40_000, 80_000];
// A typical phone photo (12 MP JPEG/HEIC) is roughly 2.5 to 4.5 MB
const MB_PER_PHOTO = 3.5;

const PLANS = [
  { name: "Google account", note: "free tier, shared with Gmail and Drive", gb: 15 },
  { name: "iCloud", note: "free tier", gb: 5 },
];

const formatGb = (gb: number) => (gb < 10 ? gb.toFixed(1) : Math.round(gb).toLocaleString());

export function StorageMath() {
  const [step, setStep] = useState(4);
  const photos = STEPS[step];
  const libraryGb = (photos * MB_PER_PHOTO) / 1000;

  return (
    <div className="rounded-2xl border border-foreground/10 bg-panel p-6 sm:p-8">
      <label htmlFor="photo-count" className="text-sm text-foreground/55">
        How many photos do you have?
      </label>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <p className="text-4xl font-semibold tracking-tight tabular-nums">{photos.toLocaleString()}</p>
        <p className="text-sm text-foreground/50 tabular-nums">≈ {formatGb(libraryGb)} GB</p>
      </div>
      <input
        id="photo-count"
        type="range"
        min={0}
        max={STEPS.length - 1}
        step={1}
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
        aria-valuetext={`${photos.toLocaleString()} photos, about ${formatGb(libraryGb)} gigabytes`}
        className="mt-5 w-full cursor-pointer accent-[hsl(var(--primary))]"
      />

      <ul className="mt-8 space-y-5">
        {PLANS.map((plan) => {
          const covered = Math.min(1, plan.gb / libraryGb);
          const fits = Math.floor((plan.gb * 1000) / MB_PER_PHOTO);
          const over = libraryGb - plan.gb;
          return (
            <li key={plan.name}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span>
                  <span className="text-foreground">{plan.name}</span>{" "}
                  <span className="text-foreground/45">· {plan.gb} GB {plan.note}</span>
                </span>
                <span className={`shrink-0 tabular-nums ${over > 0 ? "text-foreground/80" : "text-foreground/50"}`}>
                  {over > 0 ? `${formatGb(over)} GB short` : "fits"}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-foreground/[0.07]">
                <div className="h-full rounded-full bg-foreground/40" style={{ width: `${covered * 100}%` }} />
              </div>
              {over > 0 && (
                <p className="mt-1.5 text-xs text-foreground/40">Full at about {fits.toLocaleString()} photos</p>
              )}
            </li>
          );
        })}
        <li>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span>
              <span className="text-foreground">Telephotos</span>{" "}
              <span className="text-foreground/45">· stored in your Telegram</span>
            </span>
            <span className="shrink-0 text-primary">fits</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-primary" />
          <p className="mt-1.5 text-xs text-foreground/40">Telegram has no total cap. Each file can be up to 2 GB.</p>
        </li>
      </ul>

      <p className="mt-8 text-xs leading-relaxed text-foreground/35">
        Assumes about {MB_PER_PHOTO} MB per phone photo. Free tiers as published by Google and Apple;
        their paid plans add more space.
      </p>
    </div>
  );
}

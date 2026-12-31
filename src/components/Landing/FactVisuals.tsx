"use client";

import { ChevronLeft, FileImage, Lock } from "lucide-react";
import Image from "next/image";
import { easeOut, useScrollTimeline } from "./useScrollTimeline";

const MB_PER_PHOTO = 3.5;
const LIBRARY_PHOTOS = 46_400;

/** A library that keeps growing and never reaches a ceiling. */
export function NoCapVisual() {
  const [ref, t] = useScrollTimeline<HTMLDivElement>(2200);
  const p = easeOut(t / 2200);
  const photos = Math.round(LIBRARY_PHOTOS * p);
  const gb = (photos * MB_PER_PHOTO) / 1000;

  return (
    <div ref={ref} className="w-full max-w-[290px] rounded-2xl border border-foreground/[0.08] bg-popover p-5 shadow-2xl shadow-black/40">
      <div className="flex items-baseline justify-between text-[12px] text-foreground/50">
        <span>Your library</span>
        <span className="tabular-nums">{photos.toLocaleString("en-US")} photos</span>
      </div>
      <p className="mt-1 text-[32px] font-medium leading-none tracking-tight tabular-nums">
        {gb.toFixed(1)} <span className="text-lg text-foreground/50">GB</span>
      </p>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-foreground/[0.06]">
        {/* Fades out instead of ending: there is no right-hand edge to hit */}
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary/70 to-primary/0"
          style={{ width: `${18 + 82 * p}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-foreground/50">
        <span>0</span>
        <span>No limit</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
        <span className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-foreground/65">2 GB per file</span>
        <span className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-foreground/65">4 GB with Premium</span>
      </div>
    </div>
  );
}

/** The original file and the chat-sized copy, saved side by side. */
export function OriginalVisual() {
  return (
    <div className="w-full max-w-[290px] overflow-hidden rounded-2xl border border-foreground/[0.08] bg-popover shadow-2xl shadow-black/40">
      <div className="flex gap-3.5 p-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[10px]">
          <Image src="/hero/h8.jpg" alt="" fill sizes="64px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13px] font-medium">IMG_2048.JPG</p>
            <span className="shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">Original</span>
          </div>
          <p className="mt-1 text-[12px] text-foreground/55 tabular-nums">4032 × 3024 · 4.2 MB</p>
          <p className="mt-0.5 text-[12px] text-foreground/50">Exactly as uploaded</p>
        </div>
      </div>
      <div className="flex items-center gap-3.5 border-t border-foreground/[0.06] bg-foreground/[0.02] px-4 py-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-foreground/[0.06] text-foreground/55">
          <FileImage className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] text-foreground/75">Smaller copy for chats</p>
          <p className="text-[11px] text-foreground/50 tabular-nums">2560 × 1920 · 0.9 MB</p>
        </div>
      </div>
    </div>
  );
}

/** The same album, as it looks inside the Telegram app. */
export function TelegramVisual() {
  const [ref, t] = useScrollTimeline<HTMLDivElement>(1600, 0.6);
  const arrived = t > 700;

  return (
    <div
      ref={ref}
      className="h-full w-full max-w-[236px] self-start pt-5 [mask-image:linear-gradient(to_bottom,black_84%,transparent)]"
    >
      <div className="rounded-t-[30px] border border-b-0 border-foreground/10 bg-[#0b0b0e] p-[6px] pb-0 shadow-2xl shadow-black/50">
        <div className="h-[260px] overflow-hidden rounded-t-[24px] bg-[#131317]">
          <div className="flex items-center justify-between px-5 pb-1 pt-2.5 text-[10px] font-medium text-foreground/70">
            <span>9:41</span>
            <span className="h-[5px] w-10 rounded-full bg-foreground/15" />
          </div>
          <div className="flex items-center gap-2 border-b border-foreground/[0.06] px-2.5 pb-2 pt-1">
            <ChevronLeft className="h-4 w-4 text-foreground/50" aria-hidden="true" />
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">T</span>
            <div className="min-w-0 leading-tight">
              <p className="text-[12px] font-medium">Trips</p>
              <p className="flex items-center gap-1 text-[10px] text-foreground/50">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" /> private channel
              </p>
            </div>
          </div>

          <div className="space-y-1.5 p-2.5">
            <div className="ml-auto w-[88%] overflow-hidden rounded-[14px] bg-foreground/[0.07]">
              <div className="grid h-[82px] grid-cols-[1.3fr_1fr] gap-[2px]">
                <div className="relative row-span-2">
                  <Image src="/hero/h1.jpg" alt="" fill sizes="120px" className="object-cover" />
                </div>
                <div className="relative">
                  <Image src="/hero/h7.jpg" alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="relative">
                  <Image src="/hero/h5.jpg" alt="" fill sizes="80px" className="object-cover" />
                </div>
              </div>
              <p className="px-2 py-0.5 text-right text-[9px] text-foreground/50">Yesterday 18:04</p>
            </div>

            <div
              className={`ml-auto w-[58%] overflow-hidden rounded-[14px] bg-foreground/[0.07] transition-all duration-500 ease-out ${
                arrived ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <div className="relative h-[58px]">
                <Image src="/hero/h4.jpg" alt="" fill sizes="140px" className="object-cover" />
              </div>
              <p className="px-2 py-0.5 text-right text-[9px] text-foreground/50">just now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

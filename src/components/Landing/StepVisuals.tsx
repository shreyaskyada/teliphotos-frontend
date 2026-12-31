"use client";

import { Check, Lock } from "lucide-react";
import Image from "next/image";
import { clamp01, easeOut, typed, useScrollTimeline } from "./useScrollTimeline";

const card = "w-full max-w-[272px] rounded-2xl border border-foreground/[0.08] bg-popover p-4 shadow-2xl shadow-black/40";
const field = "flex h-10 items-center rounded-[10px] bg-foreground/[0.06] px-3 text-[13px]";

function Caret({ show }: { show: boolean }) {
  if (!show) return null;
  return <span className="caret ml-px inline-block h-4 w-px bg-primary" aria-hidden="true" />;
}

const PHONE = "+44 7700 900123";
const CODE = "41729";

export function LoginVisual() {
  const [ref, t] = useScrollTimeline<HTMLDivElement>(3400);
  const phone = typed(PHONE, t, 250, 60);
  const codeFrom = 1500;
  const digits = CODE.split("").filter((_, i) => t >= codeFrom + i * 180);
  const done = t >= 2700;

  return (
    <div ref={ref} className={card} aria-hidden="true">
      <p className="text-[11px] text-foreground/55">Phone number</p>
      <div className={`${field} mt-1.5 tabular-nums`}>
        {phone}
        <Caret show={t < codeFrom && t > 0} />
      </div>

      <p className="mt-3.5 text-[11px] text-foreground/55">Code from Telegram</p>
      <div className="mt-1.5 flex gap-1.5">
        {CODE.split("").map((_, i) => {
          const digit = digits[i];
          const active = !done && t >= codeFrom - 200 && digits.length === i;
          return (
            <span
              key={i}
              className={`grid h-11 flex-1 place-items-center rounded-[10px] text-[15px] font-medium tabular-nums transition-colors duration-300 ${
                done
                  ? "bg-primary/15 text-primary"
                  : active
                    ? "bg-foreground/[0.06] ring-1 ring-primary/70"
                    : "bg-foreground/[0.06]"
              }`}
            >
              {digit && <span className="motion-safe:animate-[rise_0.25s_ease-out_both]">{digit}</span>}
            </span>
          );
        })}
      </div>

      <div
        className={`mt-3.5 flex h-5 items-center gap-1.5 text-[12px] text-foreground/70 transition-opacity duration-300 ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
        Logged in. No password needed.
      </div>
    </div>
  );
}

const NAME = "Family trip";

export function ChannelVisual() {
  const [ref, t] = useScrollTimeline<HTMLDivElement>(3000);
  const name = typed(NAME, t, 300, 85);
  const pressed = t >= 1700 && t < 1900;
  const created = t >= 1900;

  return (
    <div ref={ref} className="w-full max-w-[272px]" aria-hidden="true">
      <div className={card}>
        <p className="text-[14px] font-semibold">New channel</p>
        <p className="mt-3 text-[11px] text-foreground/55">Name</p>
        <div className={`${field} mt-1.5 ring-1 ${created ? "ring-transparent" : "ring-primary/60"}`}>
          {name || <span className="text-foreground/35">e.g. Family trip</span>}
          <Caret show={!created && t > 0} />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <span className="inline-flex h-8 items-center rounded-full px-3 text-[12px] text-foreground/60">Cancel</span>
          <span
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-all duration-150 ${
              created ? "bg-primary text-primary-foreground" : "bg-foreground text-background"
            } ${pressed ? "scale-95" : ""}`}
          >
            {created && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            {created ? "Created" : "Create"}
          </span>
        </div>
      </div>
      <div
        className={`mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-popover px-3 py-1.5 text-[11px] text-foreground/70 transition-all duration-500 ${
          created ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        }`}
      >
        <Lock className="h-3 w-3 text-primary" aria-hidden="true" />
        Private channel on your account
      </div>
    </div>
  );
}

const FILES = [
  { name: "IMG_0412.JPG", size: "3.8 MB", src: "/hero/h7.jpg", start: 200 },
  { name: "IMG_0413.JPG", size: "4.1 MB", src: "/hero/h3.jpg", start: 700 },
  { name: "IMG_0414.JPG", size: "3.2 MB", src: "/hero/h6.jpg", start: 1200 },
];
const UPLOAD_MS = 1300;

export function UploadVisual() {
  const [ref, t] = useScrollTimeline<HTMLDivElement>(3000);
  const progress = FILES.map((f) => easeOut(clamp01((t - f.start) / UPLOAD_MS)));
  const finished = progress.filter((p) => p >= 1).length;
  const allDone = finished === FILES.length;

  return (
    <div ref={ref} className={`${card} p-0`} aria-hidden="true">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-[13px] font-medium">{allDone ? "3 photos uploaded" : "Uploading 3 photos"}</p>
        <span
          className={`grid h-5 w-5 place-items-center rounded-full transition-colors duration-300 ${
            allDone ? "bg-primary text-primary-foreground" : "bg-foreground/[0.08] text-transparent"
          }`}
        >
          <Check className="h-3 w-3" strokeWidth={3.5} />
        </span>
      </div>
      <div className="h-[3px] bg-foreground/[0.06]">
        <div
          className="h-full bg-primary transition-[width] duration-200"
          style={{ width: `${(progress.reduce((a, b) => a + b, 0) / FILES.length) * 100}%` }}
        />
      </div>
      <ul className="space-y-0.5 p-2">
        {FILES.map((file, i) => {
          const p = progress[i];
          return (
            <li key={file.name} className="flex items-center gap-3 rounded-[10px] px-2 py-2">
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[7px] bg-foreground/[0.06]">
                <Image src={file.src} alt="" fill sizes="36px" className="object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[12px] text-foreground/85">{file.name}</p>
                  <p className="shrink-0 text-[11px] text-foreground/50 tabular-nums">
                    {p >= 1 ? file.size : p > 0 ? `${Math.round(p * 100)}%` : "Waiting"}
                  </p>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-foreground/[0.07]">
                  <div
                    className={`h-full rounded-full ${p >= 1 ? "bg-foreground/35" : "bg-primary"}`}
                    style={{ width: `${p * 100}%` }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

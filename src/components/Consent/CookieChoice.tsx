"use client";

import { setAdConsent, useAdConsent } from "./adConsent";

const LABEL = {
  granted: "You've allowed ad cookies.",
  denied: "You've said no to ad cookies, so no ads are loaded.",
  unset: "You haven't chosen yet. We'll ask the first time ads could appear.",
};

/** Shows the visitor's current ad-cookie choice and lets them change it. */
export function CookieChoice() {
  const consent = useAdConsent();

  return (
    <div className="not-prose mt-5 flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-panel p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[15px] text-foreground/80" aria-live="polite">
        {LABEL[consent]}
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => setAdConsent("denied")}
          aria-pressed={consent === "denied"}
          className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${
            consent === "denied" ? "bg-foreground text-background" : "bg-foreground/[0.08] text-foreground hover:bg-foreground/[0.12]"
          }`}
        >
          No ad cookies
        </button>
        <button
          type="button"
          onClick={() => setAdConsent("granted")}
          aria-pressed={consent === "granted"}
          className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${
            consent === "granted" ? "bg-foreground text-background" : "bg-foreground/[0.08] text-foreground hover:bg-foreground/[0.12]"
          }`}
        >
          Allow
        </button>
      </div>
    </div>
  );
}

"use client";

import { CONFIG } from "@telephotos/utils/config";
import Link from "next/link";
import { setAdConsent, useAdConsent } from "./adConsent";

/**
 * Asks once whether ad partners may use cookies. Both buttons are equally easy to press,
 * and nothing ad-related loads until the visitor picks "Allow".
 */
const ConsentBanner = () => {
  const consent = useAdConsent();
  if (!CONFIG.ADS_ENABLED || consent !== "unset") return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[9998] rounded-2xl border border-foreground/10 bg-popover/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[380px]"
    >
      <p id="consent-title" className="text-sm font-semibold text-foreground">
        Ads keep Telephotos free
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/60">
        Our ad partners would like to use cookies to pick which ads you see. Your photos are never
        used for ads either way.{" "}
        <Link href="/cookies" className="text-foreground/80 underline decoration-foreground/30 underline-offset-2 hover:text-foreground">
          Cookie policy
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setAdConsent("denied")}
          className="h-9 rounded-full bg-foreground/[0.08] text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.12]"
        >
          No thanks
        </button>
        <button
          type="button"
          onClick={() => setAdConsent("granted")}
          className="h-9 rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Allow
        </button>
      </div>
    </div>
  );
};

export default ConsentBanner;

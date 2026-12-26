"use client";

import { CONFIG } from "@telephotos/utils/config";
import { useSyncExternalStore } from "react";

/**
 * Whether the visitor lets our ad partners use cookies. Ad scripts only load after "granted".
 * Stored per browser in localStorage; bump the version to ask everyone again (e.g. new partners).
 */
export type AdConsent = "granted" | "denied" | "unset";

const STORAGE_KEY = "telephotos:ad-consent";
const VERSION = 1;
const CHANGE_EVENT = "telephotos:ad-consent-change";

const read = (): AdConsent => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return "unset";
    const saved = JSON.parse(raw) as { choice?: string; version?: number };
    if (saved.version !== VERSION) return "unset";
    return saved.choice === "granted" || saved.choice === "denied" ? saved.choice : "unset";
  } catch {
    return "unset";
  }
};

export const setAdConsent = (choice: "granted" | "denied") => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ choice, version: VERSION, at: new Date().toISOString() })
    );
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded
    memoryChoice = choice;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

/** Forgets the choice, so the banner asks again. */
export const resetAdConsent = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // nothing stored
  }
  memoryChoice = null;
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

let memoryChoice: AdConsent | null = null;

const subscribe = (onChange: () => void) => {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
};

const getSnapshot = (): AdConsent => memoryChoice ?? read();
// The server never knows the choice, so nothing ad-related renders until the client checks
const getServerSnapshot = (): AdConsent => "unset";

export const useAdConsent = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

/** Ads are switched on for this build and the visitor allowed ad cookies. */
export const useAdsAllowed = () => {
  const consent = useAdConsent();
  return CONFIG.ADS_ENABLED && consent === "granted";
};

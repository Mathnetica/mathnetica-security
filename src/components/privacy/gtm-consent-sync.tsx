"use client";

import { useEffect } from "react";
import { readConsent, type CookieConsent } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function updateAnalyticsConsent(granted: boolean) {
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ??
    function gtagFallback(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
}

/** Keeps Google Consent Mode in sync with the on-site cookie banner. */
export function GtmConsentSync() {
  useEffect(() => {
    const existing = readConsent();
    if (existing) updateAnalyticsConsent(existing.analytics);

    function onConsent(event: Event) {
      const detail = (event as CustomEvent<CookieConsent>).detail;
      updateAnalyticsConsent(detail?.analytics === true);
    }

    window.addEventListener("mathnetica:consent", onConsent);
    return () => window.removeEventListener("mathnetica:consent", onConsent);
  }, []);

  return null;
}

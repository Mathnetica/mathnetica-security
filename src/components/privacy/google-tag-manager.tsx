"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import { readConsent, type CookieConsent } from "@/lib/consent";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Loads Google Tag Manager only after the user opts into analytics cookies.
 * Matches the site consent banner; does not inject GTM before consent.
 */
export function ConsentGatedGoogleTagManager() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    function sync(consent: CookieConsent | null = readConsent()) {
      setAllowed(Boolean(gtmId) && consent?.analytics === true);
    }

    sync();

    function onConsent(event: Event) {
      const detail = (event as CustomEvent<CookieConsent>).detail;
      sync(detail ?? readConsent());
    }

    window.addEventListener("mathnetica:consent", onConsent);
    return () => window.removeEventListener("mathnetica:consent", onConsent);
  }, []);

  if (!allowed || !gtmId) return null;

  return <GoogleTagManager gtmId={gtmId} />;
}

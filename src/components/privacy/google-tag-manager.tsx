import Script from "next/script";
import { GtmConsentSync } from "@/components/privacy/gtm-consent-sync";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const isValidGtmId = Boolean(gtmId && /^GTM-[A-Z0-9]+$/.test(gtmId));

/**
 * Google tag for GTM, rendered in the initial HTML so Google can detect it.
 * Consent Mode defaults to denied; analytics storage is granted only after opt-in.
 */
export function GoogleTagManager() {
  if (!isValidGtmId || !gtmId) return null;

  return (
    <>
      <Script id="gtm-consent-default" strategy="beforeInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500
        });
        gtag('js', new Date());
        try {
          var stored = JSON.parse(localStorage.getItem('mathnetica-cookie-consent') || 'null');
          if (stored && stored.analytics === true) {
            gtag('consent', 'update', { analytics_storage: 'granted' });
          }
        } catch (e) {}
      `}</Script>
      <Script
        id="gtm-js"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        strategy="beforeInteractive"
      />
      <GtmConsentSync />
    </>
  );
}

# Analytics configuration

## Google Tag Manager

GTM loads from the root layout via `src/components/privacy/google-tag-manager.tsx`.

Enable with:

```
NEXT_PUBLIC_GTM_ID=GTM-5VX82WZW
```

The Google tag is present on every page so Google can detect the container. Consent Mode defaults `analytics_storage` to `denied`. Accepting analytics cookies updates consent to `granted`. Rejecting optional cookies keeps measurement storage off.

CSP in `src/lib/security/headers.ts` allows `googletagmanager.com` and Google Analytics collect endpoints.

## Plausible (optional adapter)

Preferred first-party event adapter when configured: **Plausible Analytics**.

Adapter: `src/lib/analytics/index.ts`.

Plausible remains **disabled** until:

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mathnetica.com
```

are set, and privacy / consent requirements are satisfied.

Tracked event names (when enabled): page views, nav interactions, search usage, contact submit, external links, article engagement.

Never send form field contents or PII to analytics.

Consent is stored in `localStorage` under `mathnetica-cookie-consent` via the on-site cookie banner. Analytics events are suppressed until the user opts in.

**Legal review required** before enabling production analytics in the EU/EEA context.


# Analytics configuration

## Google Tag Manager

GTM container loads via `@next/third-parties/google` in `src/components/privacy/google-tag-manager.tsx`, mounted from the root layout.

Enable with:

```
NEXT_PUBLIC_GTM_ID=GTM-5VX82WZW
```

GTM is injected **only after** the visitor accepts analytics cookies (or enables analytics in cookie settings). Rejecting optional cookies keeps GTM unloaded.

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


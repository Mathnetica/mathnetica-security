# Analytics configuration

Preferred provider: **Plausible Analytics**.

Adapter: `src/lib/analytics/index.ts`.

Analytics remain **disabled** until:

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mathnetica.com
```

are set, and privacy / consent requirements are satisfied.

Tracked event names (when enabled): page views, nav interactions, search usage, contact submit, external links, article engagement.

Never send form field contents or PII to analytics.

Consent is stored in `localStorage` under `mathnetica-cookie-consent` via the on-site cookie banner. Analytics events are suppressed until the user opts in.

**Legal review required** before enabling production analytics in the EU/EEA context.


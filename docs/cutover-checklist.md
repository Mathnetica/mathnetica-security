# Domain cutover checklist (mathnetica.com → this site on Vercel)

## Analytics (important finding)

The **current live / consulting site does not embed Google Analytics, GTM, or Plausible**.

There is **no Measurement ID / GTM container to copy** from `/Users/arbak/Documents/consulting/consulting`.

Cookie consent on the old site allows optional analytics, but no provider script is loaded.

### New site

- GTM: Google tag in root layout (`GTM-5VX82WZW`)
- Set `NEXT_PUBLIC_GTM_ID=GTM-5VX82WZW` on Vercel (and locally via `.env.local`)
- Tag is detectable on page load; analytics storage waits for cookie consent
- Optional Plausible adapter: `src/lib/analytics/index.ts` (still env-gated; see `docs/analytics.md`)
- Cookie banner already exists

## Canonical domain

| Source | Canonical URL |
|--------|----------------|
| Live robots / old site code | `https://mathnetica.com` (apex) |
| This repo (`siteConfig.url`, security.txt) | `https://www.mathnetica.com` |

**Action before go-live:** pick one primary host in Vercel (apex **or** www), redirect the other, and set `siteConfig.url` + `NEXT_PUBLIC_SITE_URL` to match. Mismatched www/apex hurts SEO and cookies.

## Already present on the new site (robots / SEO)

- `src/app/robots.ts` — allow `/`, disallow `/api/`, sitemap, host; noindex on Vercel preview
- `src/app/sitemap.ts`
- Open Graph / Twitter metadata + `opengraph-image`
- JSON-LD organisation / website
- `public/.well-known/security.txt`
- Security headers (CSP, etc.)
- Legacy URL redirects (old consulting paths)

## Vercel DNS / Search Console

1. Point `mathnetica.com` (+ `www`) to the new Vercel project.
2. In Google Search Console, keep the same property; after cutover request indexing of `/` and submit `sitemap.xml`.
3. If a Search Console HTML verification meta tag or DNS TXT exists **outside** the old repo, re-apply it on the new project (nothing found in consulting source).
4. Preserve email DNS (MX/SPF/DKIM) — unrelated to the Next.js app.

## Optional env on Vercel

```
NEXT_PUBLIC_SITE_URL=https://mathnetica.com   # or www — must match primary
NEXT_PUBLIC_NOINDEX=false
NEXT_PUBLIC_ANALYTICS_PROVIDER=               # leave empty until ready
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

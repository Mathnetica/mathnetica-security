# Domain cutover checklist (mathnetica.com → this site on Vercel)

## Analytics (important finding)

The **current live / consulting site does not embed Google Analytics, GTM, or Plausible**.

There is **no Measurement ID / GTM container to copy** from `/Users/arbak/Documents/consulting/consulting`.

Cookie consent on the old site allows optional analytics, but no provider script is loaded.

### New site

- Adapter: `src/lib/analytics/index.ts` (Plausible, consent-gated)
- Disabled until env is set (see `.env.example` / `docs/analytics.md`)
- Cookie banner already exists

If you want analytics after cutover:

1. Create a Plausible site for `mathnetica.com` (preferred, matches privacy docs), **or** add GA4 later as a separate adapter.
2. Set on Vercel:
   - `NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible`
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=mathnetica.com`
3. Add a small Plausible `<script>` loader in the root layout (currently the adapter expects `window.plausible` but does not inject the script yet).
4. Keep consent-gated behaviour for EU/EEA.

Do **not** invent a Google Analytics ID — check Google Search Console / Analytics accounts manually if something was configured only via DNS/tag manager outside the repo.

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

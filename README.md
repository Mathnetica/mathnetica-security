# Mathnetica

Cybersecurity, intelligence and advanced security engineering website.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, MDX, Zod, next-themes.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm test` | Vitest unit tests |
| `pnpm test:e2e` | Playwright smoke tests |

## Documentation

- [Design system](docs/design-system.md)
- [Editorial publishing](docs/editorial-publishing.md)
- [Redirects](docs/redirects.md)
- [Analytics](docs/analytics.md)
- [Security](SECURITY.md)
- Master brief: [docs/news.md](docs/news.md)

## Environment

Copy `.env.example` to `.env.local`. Contact form delivery and analytics stay disabled until configured.

## Deployment

Deploy as a standard Next.js application (Node or compatible hosting). Set `NEXT_PUBLIC_SITE_URL=https://www.mathnetica.com`. Preview deployments should set `NEXT_PUBLIC_NOINDEX=true`.

Do not deploy over production without explicit approval.


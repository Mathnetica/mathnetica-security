# Security Policy

## Reporting a vulnerability

Email **research@mathnetica.com** with a clear description of the issue, affected URLs or components, and reproduction steps where appropriate.

Please allow reasonable time for assessment before public disclosure.

## Scope

This repository powers the Mathnetica marketing and intelligence website. Reports related to:

- Cross-site scripting or injection
- Authentication / session issues (if introduced)
- Sensitive data exposure
- Dependency vulnerabilities with practical impact

are welcome.

Out of scope: purely theoretical issues without a realistic attack path, and third-party services we do not control.

## Security practices

- Security headers (CSP, HSTS in production, frame protection, referrer policy)
- Server-side validation for contact submissions
- Rate limiting on public contact endpoint
- Trusted MDX content only (no remote untrusted MDX execution)
- Drafts excluded from production routes, RSS, search and sitemaps
- Analytics disabled until explicitly configured

## Hosting notes

Production deployments should terminate TLS at the edge, enforce HTTPS redirects, and review CSP compatibility when adding third-party scripts.

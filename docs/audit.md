# Mathnetica — Production Audit & Refinement

Act as a principal Next.js engineer, cybersecurity architect, accessibility specialist, technical SEO expert and senior creative director.

Audit and refine the existing production website:

https://www.mathnetica.com/

The current implementation establishes a promising visual and technical foundation. Do not start another complete redesign. Preserve the existing architecture, routes, content system and brand direction.

## 1. Brand identity — non-negotiable

Preserve the following identity:

MATHNETICA

EUROPEAN SECURITY ENGINEERING

The science of security.

From Amsterdam.

Advancing cybersecurity for the quantum era.

Mathnetica is an independent European research and engineering initiative focused on cybersecurity, cryptography and quantum-era security.

Quantum security and post-quantum cryptography must remain foundational to the brand, not secondary capabilities.

Target sectors include government, defence, critical infrastructure, artificial intelligence, advanced computing and autonomous systems.

Communicate openness to strategic partnerships and procurement opportunities without implying unverified contracts, affiliations, certifications or procurement readiness.

## 2. Visual refinement

Preserve the existing mint-green, graphite and monochromatic design system.

Primary art-direction reference:

https://dribbble.com/shots/27522527-Critical-Infrastructure-Security-Website-Concept

Use it as inspiration for editorial rhythm, architectural typography and image treatment while maintaining an original Mathnetica identity.

Required refinements:

- Improve the visual presence of the Mathnetica wordmark.
- Preserve Space Grotesk, Inter and IBM Plex Mono.
- Improve the relationship between the hero headline and supporting statement.
- Establish consistent content containment and spacing.
- Reduce unnecessary borders and excessive technical labels.
- Introduce selective background contrast between sections.
- Improve the footer layout and reduce its visual density.
- Preserve the existing mint-green technical artwork.
- Avoid reusing the same illustration for unrelated research topics.
- Introduce dedicated image slots for quantum computing, cryptography, AI security, critical infrastructure and autonomous systems.
- Make the image associated with post-quantum cryptography relevant to cryptography rather than aerospace.
- Ensure all artwork has suitable light and dark mode treatment.
- Avoid generic WordPress, SaaS, dashboard and shadcn template aesthetics.

Do not add gradients, excessive animation, glassmorphism or rounded feature-card grids.

## 3. Homepage composition

Refine the homepage without replacing the existing brand identity.

Give greater visual and editorial prominence to:

- Quantum-era cybersecurity
- Post-quantum cryptography
- Cryptographic agility
- Critical infrastructure security
- Research and open-source engineering

Include a genuine strategic vision section:

Title:
A European capital for the science of security.

Description:
Our ambition is to help establish Amsterdam as a leading European centre for cybersecurity research, quantum security and advanced security engineering.

By connecting scientific research, open innovation and strategic partnerships, Mathnetica aims to contribute to Europe's technological sovereignty and long-term digital resilience.

Present this explicitly as Mathnetica's ambition.

## 4. Navigation and search

Improve the existing mega menus.

- Preserve keyboard accessibility.
- Improve menu organization and visual balance.
- Use the secondary column for genuine featured research or project content instead of redundant overview links.
- Improve discoverability of Mathnetica Labs.
- Ensure consistent active navigation states.
- Test Escape, Tab, Shift+Tab, Enter and arrow-key behavior.
- Ensure focus restoration after closing dialogs.
- Test all navigation links.

The production global search currently returns duplicate Post-Quantum Security entries.

Investigate the search index implementation.

Deduplicate by normalized canonical URL or stable content identifier while preserving genuinely distinct research and capability documents.

Test search queries including:

- quantum
- PQC
- cryptography
- cryptographic agility
- Amsterdam
- defence
- QBridge
- Kubernetes

Implement useful empty states and verify that result selection consistently navigates to the correct page.

## 5. Intelligence and research content

The production website currently exposes demonstration articles with sample-prefixed URLs.

The existing RSS feed contains no articles.

Implement a consistent content-publication workflow.

- Separate draft, sample and published content explicitly.
- Exclude sample and draft content from production homepage listings, public search, RSS, sitemap and related articles.
- Keep existing sample URLs non-indexable until they are removed or replaced according to a documented migration plan.
- Never index placeholders.
- Add a professional empty state where real published content is not yet available.
- Preserve existing article layouts and improve their editorial quality.
- Introduce dedicated article cover artwork.
- Add citations, references, author profiles, publication dates and update dates.
- Support mathematical notation, technical diagrams, code examples and accessible tables.
- Add article-specific Open Graph metadata.
- Generate RSS entries automatically for published articles only.

Do not invent cybersecurity news, research results, publications, CVEs, authors or partnerships.

Prepare an editorial workflow for original research and technical analysis.

## 6. SEO

Inspect and improve the existing Next.js Metadata API implementation.

Recommended homepage title:

Mathnetica — Cybersecurity & Quantum Security Research

Recommended description:

Amsterdam-based European cybersecurity research and engineering initiative focused on post-quantum cryptography, critical infrastructure and emerging security technologies.

Verify:

- Unique titles and descriptions.
- Canonical URLs.
- Open Graph images.
- Twitter/X metadata.
- Organization JSON-LD.
- Article and BreadcrumbList structured data.
- Real author information.
- Production and preview indexing behavior.
- Sitemap correctness.
- Robots directives.
- Broken links.
- Redirects from previous Mathnetica URLs.

The current sitemap assigns the deployment timestamp as lastmod to all pages.

Replace this with accurate content modification dates where available. Otherwise omit lastmod instead of inventing a modification date.

Exclude internal search-result pages, non-published content and empty low-value category pages from indexing where appropriate.

Ensure sitemap, metadata, canonical URLs and publication rules use the same content source.

## 7. Responsive design

Use Playwright browser tests to inspect the actual rendered website at:

320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS pixels.

Test light and dark mode.

Check:

- Mobile navigation.
- Header overflow.
- Hero heading wrapping.
- Hero image cropping.
- Focus-area strip.
- Research layouts.
- Intelligence filters.
- Article readability.
- Code blocks and tables.
- Search dialog.
- Cookie settings.
- Footer.

Capture screenshots for representative desktop and mobile layouts.

Fix all unintended horizontal overflow, clipped content and layout inconsistencies.

## 8. Accessibility

Target WCAG 2.2 AA.

Run axe-core and manual keyboard tests.

Verify:

- Semantic landmarks.
- Heading hierarchy.
- Skip-to-content behavior.
- Accessible names.
- Accessible menu disclosure behavior.
- Dialog focus management.
- Keyboard navigation.
- Visible focus indicators.
- Text contrast in both themes.
- Image alternative text.
- Touch-target dimensions.
- 200% zoom.
- Reduced-motion preferences.

Aim for comfortable 44px touch targets without compromising desktop visual proportions.

Do not claim accessibility conformance without appropriate testing.

## 9. Performance

Measure the existing production build on a controlled local or preview environment before making optimizations.

Configure Lighthouse CI.

Targets:

- Lighthouse Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+
- LCP: 2.5 seconds or less
- INP: 200 milliseconds or less
- CLS: 0.1 or less

Treat these as targets, not verified existing scores.

Optimize:

- Next.js image sizes and srcset.
- Hero image loading priority.
- Responsive image dimensions.
- Modern image output formats.
- Font loading.
- Font subset sizes.
- Client JavaScript.
- Unnecessary prefetching.
- Caching.
- Search index size.
- Server and client component boundaries.

The current research image uses viewport-wide image sizing despite appearing inside a narrower desktop column. Review all image sizes declarations.

Compare before and after results under the same test configuration.

## 10. Security and trust

Mathnetica is a cybersecurity research organization. Its own implementation must reflect a high engineering standard.

Review the repository and deployment configuration.

Use safe, passive inspection of ordinary HTTP responses. Do not perform penetration testing, vulnerability exploitation, aggressive scanning or production load testing.

Verify:

- Content-Security-Policy.
- Strict-Transport-Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Frame-ancestors.
- Secure cookie attributes where applicable.
- Environment variable handling.
- Dependency security.
- Secret scanning.
- Production source-map exposure.
- Input validation where relevant.
- Trusted MDX compilation.
- Third-party integrations.
- Preview deployment protection.
- Hosting TLS configuration.

Review the current security.txt implementation and responsible disclosure policy.

The production security.txt already exists. Preserve it and improve its maintenance process.

Create or refine a public Security & Trust page covering:

- Responsible disclosure.
- Security engineering principles.
- Cryptographic agility.
- Quantum-era security considerations.
- Open-source project security policies.
- Public security advisories where applicable.

Document the actual TLS and post-quantum capabilities supported by the hosting provider.

Do not claim hybrid PQC TLS support unless verified.

Do not enable incompatible CSP directives or security policies blindly. Test them and document hosting-level limitations.

Add:

- Dependabot or equivalent dependency management.
- Secret scanning in CI.
- Dependency audit.
- SBOM generation using an established format.
- CI security regression checks.

## 11. Analytics and privacy

Review the existing consent and analytics integration.

Confirm that:

- Optional analytics are not initialized before required consent.
- Rejecting optional cookies works.
- Consent withdrawal works.
- Preferences persist correctly.
- Sensitive search queries or contact information are not transmitted to analytics.
- The cookie and privacy policies describe the actual behavior.

If no analytics provider is configured, document this accurately rather than claiming analytics are operational.

Avoid adding unnecessary third-party tracking.

## 12. Partnerships and institutional credibility

Preserve the strategic positioning towards:

- Government and public-sector institutions.
- Defence organisations.
- NATO-related organisations.
- Critical infrastructure operators.
- Universities and researchers.
- European research and innovation programmes.
- Industrial technology partners.

Review public copy for unsupported claims.

Replace procurement-ready wording with clear statements of openness to procurement discussions unless formal readiness is verified.

Preserve and strengthen the existing Labs projects:

- QBridge
- Mathnetica Tools for CUDA-Q
- Hybrid Control Layer

Provide genuine repository links, documentation and maturity status where available.

Prepare a founder/researcher profile component, but do not invent professional credentials or personal information.

## 13. Quality assurance

Before changing anything:

- Inspect the repository.
- Identify the actual implementation of the audited features.
- Record a baseline.
- Create an ordered remediation plan.
- Distinguish confirmed defects from recommendations.

Implement changes in small, reviewable phases.

Suggested priority order:

P0 — Production correctness, content publication rules, security review, accessibility and responsive testing.

P1 — Design refinement, navigation and search improvements.

P2 — SEO, performance and editorial architecture.

P3 — Research credibility and long-term engineering foundations.

Run:

- Lint
- TypeScript type checking
- Unit tests
- Playwright tests
- Accessibility tests
- Production build
- Lighthouse CI

Create a final audit report containing:

- Confirmed findings.
- Fixed issues.
- Files changed.
- Before and after screenshots.
- Measured results.
- Remaining risks and limitations.
- Deployment verification checklist.

Do not fabricate test results.

Do not deploy to production automatically. Prepare the changes for review.

The goal is not another redesign.

The goal is to mature Mathnetica into a distinctive, credible, technically excellent European cybersecurity and quantum-security research platform.

Preserve the science, the ambition and the Amsterdam identity.
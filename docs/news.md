# MATHNETICA — Website Redesign & Engineering Master Prompt

## 1. Role and objective

Act as an award-winning creative director, senior UI/UX designer, brand strategist and principal Next.js engineer.

Your task is to completely redesign and rebuild the Mathnetica website:

https://www.mathnetica.com/

Transform Mathnetica into a sophisticated, internationally positioned cybersecurity, advanced security engineering and technology research brand.

The website must communicate:

- Technical excellence
- Scientific intelligence
- Cyber resilience
- National security
- Advanced computing
- Engineering credibility
- European technological sovereignty

The result must feel like an established, serious deep-tech research and cybersecurity organization, not a generic startup, SaaS template or AI-generated website.

The website should combine a corporate technology website with an independent, high-quality cybersecurity research and intelligence publication.

All website content should initially be in professional English.

## 2. Primary visual reference — highest priority

Use this website design as the primary visual reference:

https://dribbble.com/shots/27522527-Critical-Infrastructure-Security-Website-Concept

Study the Halden design by Gary Szaszik carefully.

If reference screenshots are provided in the repository, inspect them before implementing anything.

Recreate the same level of visual sophistication and closely follow its design language:

- Typography and typographic hierarchy
- Navigation structure
- Content proportions
- Grid system
- Hero composition
- Generous whitespace
- Muted green visual identity
- Monochromatic surfaces
- Editorial layout
- Technical imagery
- Dithered textures
- Minimalist interface elements
- Precise alignment
- Restrained use of color
- Overall visual rhythm

The result should be extremely close to the reference in visual quality, atmosphere and design philosophy, while maintaining an original Mathnetica identity.

Do not copy the Halden logo, proprietary imagery, marketing copy or brand assets.

Do not replace this visual direction with a conventional shadcn dashboard or a generic SaaS landing page.

Secondary inspiration:

- https://helsing.ai/
- https://www.anduril.com/
- https://www.sandboxaq.com/
- https://www.quantamagazine.org/
- https://blog.trailofbits.com/

These are secondary references only. Halden remains the primary visual direction.

## 3. Brand positioning

Brand name:

**Mathnetica**

Brand descriptor:

SECURITY · INTELLIGENCE · RESEARCH

Primary headline:

**Security for a world in transition.**

Supporting headline:

Engineering trust across critical infrastructure, artificial intelligence and advanced computing.

Alternative editorial statement:

The science of resilience.

Brand mission:

Mathnetica explores and engineers the security foundations required to protect increasingly complex digital, intelligent and autonomous systems.

The brand operates at the intersection of:

- Cybersecurity
- Critical infrastructure security
- Artificial intelligence security
- Cryptography
- Post-quantum security
- Advanced computing
- Cyber defence
- Autonomous systems security
- Security research

Avoid positioning Mathnetica exclusively as a quantum computing company.

Quantum security should be one important research domain within a broader cybersecurity strategy.

Do not claim existing military contracts, government partnerships, certifications, operational products or capabilities that have not been established.

Clearly distinguish research interests, experimental projects and available engineering services.

## 4. Technology stack

Use a modern, production-ready architecture:

- Next.js — latest stable compatible version
- App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Radix UI primitives
- Lucide React
- next-themes
- next/font
- next/image
- Motion for subtle animations where necessary
- MDX for editorial content
- Zod for schema validation
- React Hook Form where appropriate
- pnpm package manager
- ESLint
- Prettier
- Playwright
- Vitest where appropriate

Prefer React Server Components.

Use client components only when interaction requires them.

Avoid unnecessary dependencies and excessive JavaScript.

Use shadcn/ui as an accessible component foundation, not as the visual identity.

Customize every relevant component to match the Mathnetica design system.

## 5. Design system

### Typography

Use:

- Space Grotesk — headings, display typography and navigation
- Inter — body text and editorial content
- IBM Plex Mono — metadata, technical labels and selected numerical elements

Typography should be confident, precise and architectural.

Use large editorial headlines, carefully controlled letter spacing and strong visual hierarchy.

Desktop hero headline: approximately 76–104px, adjusted to the available space.

Use fluid responsive typography with CSS clamp().

Avoid excessive bold typography.

Avoid oversized rounded buttons and generic startup typography.

### Light theme

Use the following initial palette:

- Page background: #F5F6F4
- Surface: #FFFFFF
- Primary text: #191E1D
- Secondary text: #626B67
- Border: #D8DEDA
- Primary green: #519F86
- Deep green: #375F53
- Muted green: #C8D0CE
- Mint highlight: #B8E5CD

Light mode should be the primary visual presentation.

The interface should feel bright, sophisticated, calm and technical.

### Dark theme

Create a carefully designed alternative dark theme:

- Page background: #101513
- Surface: #171E1B
- Elevated surface: #202925
- Primary text: #E8EEEA
- Secondary text: #A0AEA6
- Border: #303D36
- Accent: #83C8AA
- Muted green: #375F53

Dark mode must not be a simple color inversion.

Review typography, imagery, borders, hover states, navigation, diagrams, forms and article pages independently in both themes.

Implement:

- Light mode
- Dark mode
- System preference
- Persistent theme selection
- No theme flashing during initial page load

### Layout

Use:

- 12-column desktop grid
- Maximum content width around 1440px
- Generous desktop margins
- Fluid mobile gutters
- Consistent spacing tokens
- Thin technical divider lines
- Subtle geometric details
- Mostly square or slightly rounded corners
- Minimal shadows
- Large open spaces

Avoid:

- Excessive cards
- Bento grids everywhere
- Large border radii
- Glassmorphism
- Decorative gradients
- Glowing borders
- Purple or blue AI aesthetics
- Excessive pills and badges
- Generic shadcn layouts
- Unnecessary visual decoration

The website should feel designed by a high-end independent design studio.

## 6. Hero imagery and art direction

The visual identity is extremely important.

Use the supplied Mathnetica green technical artwork as the primary hero imagery.

Look for assets in:

/public/images/brand/
/public/images/hero/
/design-references/

If artwork is not yet available, create a clearly documented image slot and a restrained temporary CSS texture. Do not silently substitute unrelated stock imagery.

The desired art direction:

- Panoramic technical compositions
- Light mint-green monochromatic imagery
- Dark graphite contrast
- Fine analog grain
- Dithering and halftone textures
- Scientific and engineering-inspired illustrations
- Subtle technical drawings
- Experimental contemporary visual art
- Abstract representations of advanced technology
- Distant silhouettes of autonomous aircraft or drones
- Minimal technical annotations where appropriate
- Sophisticated defence and deep-tech editorial imagery

Autonomous aircraft should appear subtly as symbols of future systems, not as commercial products manufactured by Mathnetica.

Hero artwork should feel intellectual, mysterious, technical and original.

Do not use:

- Hackers wearing hoodies
- Padlocks
- Shields
- Keyholes
- Binary rain
- Neon circuits
- Glowing digital spheres
- Generic network node graphics
- Mountains
- Gaming-style interfaces
- Obvious 3D AI-generated illustrations
- Stock cybersecurity photography
- Futuristic blue holograms

Do not place text directly inside the image files.

Use responsive image cropping and appropriate focal points.

Maintain a consistent visual language across the homepage, articles, research pages and other sections.

## 7. Global navigation

Create an exceptional desktop navigation system.

Desktop structure:

Mathnetica logo

- Capabilities
- Industries
- Research
- Intelligence
- About

Right side:

- Search
- Theme switcher
- Contact

Use accessible, custom-designed mega menus.

### Capabilities mega menu

- Cybersecurity Engineering
- Critical Infrastructure Security
- AI Security
- Cryptographic Security
- Post-Quantum Security
- Cloud & Platform Security
- Autonomous Systems Security

### Industries mega menu

- Critical Infrastructure
- Government & Public Sector
- Defence & Aerospace
- Artificial Intelligence
- Advanced Computing
- Digital Infrastructure

### Research mega menu

- Research Overview
- Publications
- Research Areas
- Mathnetica Labs
- Open Source

### Intelligence mega menu

- Latest Insights
- Cybersecurity News
- Threat Intelligence
- Technical Analysis
- Security Reports
- All Topics

### About mega menu

- About Mathnetica
- Our Mission
- Engineering Philosophy
- Contact

Mega menus should feature editorial typography, subtle divider lines and optional featured research content.

Avoid generic dropdown card grids.

Implement:

- Keyboard navigation
- Escape key handling
- Focus management
- Accessible submenu behavior
- Responsive navigation
- Mobile full-screen navigation
- Expandable mobile menu sections
- Body scroll locking when the mobile menu is open

The header should remain visually lightweight and closely follow the Halden reference.

## 8. Homepage

Build the homepage using the following sections.

### Section 01 — Hero

Create a premium editorial hero inspired directly by the Halden composition.

Small technical label:

ADVANCED SECURITY ENGINEERING

Main headline:

Security for a world in transition.

Supporting text:

Engineering trust across critical infrastructure, artificial intelligence and advanced computing.

Primary CTA:

Explore our capabilities

Secondary CTA:

Read our research

Use a large panoramic green technical image.

The typography and image must be composed as one coherent design rather than separate generic cards.

The hero should establish the Mathnetica brand immediately.

### Section 02 — Areas of focus

Create a thin horizontal strip containing:

CRITICAL INFRASTRUCTURE / CYBER DEFENCE / AI SECURITY / CRYPTOGRAPHY / ADVANCED COMPUTING

Use technical typography and subtle separators.

Do not create a fake partner logo strip.

### Section 03 — Mission

Small label:

01 / OUR MISSION

Headline:

Resilience is engineered.

Introduce the security challenges created by increasingly interconnected infrastructure, intelligent systems and emerging computing technologies.

Use a strong editorial layout with asymmetric columns and a restrained technical illustration.

### Section 04 — Capabilities

Small label:

02 / CAPABILITIES

Headline:

Securing the systems that matter.

Present six core capabilities:

01 — Critical Infrastructure Security

02 — AI & Intelligent Systems Security

03 — Cryptography & Quantum Security

04 — Cloud & Platform Security

05 — Cyber Defence & Resilience

06 — Autonomous Systems Security

Use an elegant numbered grid or structured editorial list.

Avoid conventional SaaS feature cards with colorful icons.

Each capability must link to its own detailed page.

### Section 05 — Research

Small label:

03 / RESEARCH

Headline:

Understanding what comes next.

Feature research directions such as:

- Post-quantum cryptography
- Cryptographic agility
- AI infrastructure security
- Software supply chain integrity
- Secure autonomous systems
- Digital sovereignty

Include a large editorial feature with a technical illustration and links to research articles.

### Section 06 — Intelligence

Small label:

04 / INTELLIGENCE

Headline:

Signals from a changing world.

Display:

- One featured article
- Latest cybersecurity news
- Technical analyses
- Research publications
- Security reports

Use a professional technology publication layout.

Show category, publication date, reading time and author where available.

Include a link to the full Intelligence portal.

### Section 07 — Mathnetica Labs

Small label:

05 / ENGINEERING & EXPERIMENTATION

Headline:

From research to engineering.

Present existing and future open-source research projects.

Clearly identify project maturity:

- Experimental
- Research
- Preview
- Published

Preserve relevant existing Mathnetica projects, including QBridge and existing quantum engineering research, where applicable.

Do not invent project capabilities or maturity.

### Section 08 — Closing statement

Create a strong minimalist closing section.

Headline:

Engineering trust in an uncertain world.

CTA:

Get in touch

Use a restrained green or graphite background.

### Section 09 — Footer

Create a sophisticated multi-column footer containing:

- Mathnetica identity
- Short brand statement
- Capabilities
- Industries
- Research
- Intelligence
- About
- Contact
- GitHub
- LinkedIn
- Privacy
- Cookie policy
- Terms
- Cookie settings

Use Amsterdam, Netherlands as the location, subject to verification against existing website information.

Preserve verified existing contact information and social links.

## 9. Website architecture

Implement complete pages, not only a homepage.

Required routes:

- /
- /capabilities
- /capabilities/[slug]
- /industries
- /industries/[slug]
- /research
- /research/[slug]
- /intelligence
- /intelligence/news
- /intelligence/analysis
- /intelligence/reports
- /intelligence/topics/[slug]
- /intelligence/[slug]
- /labs
- /labs/[slug]
- /open-source
- /about
- /contact
- /search
- /privacy
- /cookies
- /terms

Create custom 404 and error pages.

Every page must use the same visual identity, typography, spacing and component system.

Preserve existing public URLs where appropriate.

Create a redirect mapping for changed routes to prevent SEO regressions and broken links.

## 10. Intelligence portal — news and blog

The Intelligence section must become a first-class part of Mathnetica, not an ordinary company blog.

Combine the editorial quality of a serious technology publication with the visual identity of Halden.

Content types:

- News
- Technical Analysis
- Research
- Threat Intelligence
- Security Reports
- Engineering Notes
- Opinion

Topic taxonomy:

- Cybersecurity
- Critical Infrastructure
- Cyber Defence
- Artificial Intelligence
- Cryptography
- Post-Quantum Security
- Cloud Security
- Autonomous Systems
- Digital Sovereignty
- Advanced Computing

Implement:

- Featured articles
- Latest articles
- Category navigation
- Topic filters
- Full-text search
- Pagination
- Related articles
- Author information
- Reading time
- Publication date
- Last updated date
- Share functionality
- Copy article link
- RSS feed
- Article archives
- Responsive editorial layouts
- URL-based filtering

Avoid infinite scrolling as the only navigation method.

Create reusable article components for:

- Technical diagrams
- Code snippets
- Mathematical notation
- Tables
- Citations
- Source references
- Research notes
- Security advisories
- Editorial callouts

Article pages should include:

- Breadcrumbs
- Category
- Title
- Subtitle
- Author
- Published date
- Updated date
- Reading time
- Hero image
- Table of contents
- Readable article body
- References
- Related content

Article reading width should be approximately 680–780px.

Ensure code blocks, diagrams and tables work properly in dark mode and on mobile devices.

Never fabricate cybersecurity news, research findings, CVEs, authors or source references.

If demonstration content is required, label it clearly as sample content and exclude it from production publication and indexing.

## 11. Content management

Start with a Git-based editorial architecture using MDX.

Suggested structure:

content/
  intelligence/
  research/
  capabilities/
  industries/
  labs/

Create a typed content repository layer that can later be connected to a headless CMS without rewriting the frontend.

Validate content metadata using Zod.

Article metadata should support:

- title
- slug
- description
- excerpt
- author
- publishedAt
- updatedAt
- category
- tags
- image
- imageAlt
- featured
- draft
- sources
- canonicalUrl
- seoTitle
- seoDescription

Generate reading time automatically.

Exclude drafts from production routes, RSS feeds, search results and sitemaps.

Create a documented editorial workflow explaining how to publish a new article, research report or news item.

## 12. Search

Implement a global search experience.

Use a custom-designed search dialog inspired by command palettes, but visually consistent with Mathnetica.

Support:

- Keyboard shortcut Cmd/Ctrl + K
- Article search
- Research search
- Capability search
- Topic search
- Highlighted matches
- Keyboard navigation
- Empty states
- Dedicated search results page

For the initial version, use a lightweight generated search index with an appropriate search library.

Do not introduce a dedicated search server unless justified.

## 13. SEO and metadata

SEO must be implemented as part of the architecture.

Use the Next.js Metadata API.

Implement:

- Unique page titles
- Meta descriptions
- Canonical URLs
- Open Graph metadata
- Twitter/X card metadata
- Dynamic article metadata
- Open Graph images
- robots.txt
- sitemap.xml
- RSS feed
- Semantic HTML
- Breadcrumbs
- Image alt text
- Clean URL structure
- Internal linking
- Redirects for migrated pages

Implement appropriate JSON-LD structured data:

- Organization
- WebSite
- BreadcrumbList
- Article
- NewsArticle
- BlogPosting
- Person, where genuine author information exists

Do not generate fake ratings, reviews, credentials or organization details.

Default homepage SEO title:

Mathnetica — Cybersecurity, Intelligence & Advanced Security Engineering

Default meta description:

Mathnetica explores cybersecurity, critical infrastructure protection, artificial intelligence security, cryptography and advanced security engineering.

Set the canonical production origin to:

https://www.mathnetica.com

Ensure preview deployments are not indexed.

## 14. Analytics and privacy

Implement a privacy-conscious analytics architecture.

Preferred initial provider: Plausible Analytics.

Allow an alternative provider such as Umami through a configurable analytics adapter.

Do not enable external analytics until the relevant configuration and privacy requirements are satisfied.

Track meaningful events:

- Page views
- Article engagement
- Navigation interactions
- Research downloads
- Contact form submissions
- External link clicks
- Search usage
- Newsletter subscriptions, if enabled

Never send sensitive form contents or personally identifiable information to analytics.

Implement:

- Privacy policy
- Cookie policy
- Cookie settings
- Consent management where required
- Ability to withdraw consent
- No non-essential tracking before required consent

Avoid intrusive cookie banners when they are not required.

Document the actual analytics configuration and any remaining legal review requirements.

## 15. Contact and newsletter

Create a minimal, professional contact page.

Contact form:

- Name
- Organization
- Work email
- Area of interest
- Message

Implement:

- Server-side validation
- Rate limiting
- Spam protection
- Accessible validation errors
- Clear submission states
- Secure server-side delivery

Use a configurable email provider.

Do not simulate successful message delivery when no provider is configured.

Add an optional editorial newsletter component:

Mathnetica Intelligence

Research, analysis and signals from the evolving cybersecurity landscape.

Newsletter functionality must remain disabled or clearly unavailable until a real subscription provider is configured.

## 16. Security requirements

This is a cybersecurity website. Its own implementation must reflect that positioning.

Implement:

- Content Security Policy appropriate to the deployment
- Strict-Transport-Security on production HTTPS
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy
- Frame protection
- Secure handling of environment variables
- Server-side input validation
- Rate limiting for public endpoints
- Safe error handling
- Dependency auditing
- Protection against unsafe HTML injection
- No exposed secrets
- No unnecessary third-party scripts
- No sensitive information in client bundles

Use trusted MDX content only.

Do not execute untrusted remote MDX.

Create:

- SECURITY.md
- /.well-known/security.txt
- .env.example

Use a verified security contact address in security.txt. Do not invent an active mailbox.

Document hosting-level security configuration, TLS requirements and potential CSP compatibility considerations.

## 17. Accessibility

Target WCAG 2.2 AA.

Implement:

- Semantic landmarks
- Skip-to-content navigation
- Accessible mega menus
- Keyboard navigation
- Visible focus states
- Correct heading hierarchy
- Accessible dialogs
- Accessible form labels
- Sufficient contrast
- Reduced-motion support
- Accessible theme controls
- Screen-reader-friendly content

Test both light and dark themes.

Do not sacrifice accessibility for visual minimalism.

## 18. Responsive design

Design intentionally for:

- 320px
- 375px
- 390px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

Mobile must feel like a carefully designed editorial experience, not a compressed desktop layout.

Pay particular attention to:

- Hero image cropping
- Headline wrapping
- Mobile navigation
- Article readability
- Touch targets
- Technical diagrams
- Tables
- Code blocks
- Mega menu alternatives
- Footer organization

Prevent horizontal overflow.

## 19. Animation and interactions

Use motion sparingly.

Allowed:

- Subtle menu transitions
- Underline animations
- Gentle image reveals
- Refined hover states
- Small opacity transitions
- Minimal technical motion

Avoid:

- Scroll hijacking
- Heavy parallax
- Continuous decorative animation
- Excessive text reveals
- Cursor-following effects
- Large animated backgrounds
- Unnecessary WebGL

The site should feel calm, precise and confident.

Respect prefers-reduced-motion.

## 20. Performance

Optimize for excellent Core Web Vitals.

Targets:

- Lighthouse Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+
- LCP below 2.5 seconds
- CLS below 0.1
- INP below 200 milliseconds

These are targets to measure, not results to claim without testing.

Use:

- Server Components
- Static generation where appropriate
- Optimized fonts
- Responsive AVIF/WebP imagery
- Proper image dimensions
- Lazy loading below the fold
- Minimal client-side JavaScript
- Efficient caching
- Code splitting
- Optimized metadata images

Do not sacrifice visual quality unnecessarily to achieve synthetic scores.

## 21. Suggested project architecture

src/
  app/
    (marketing)/
    intelligence/
    research/
    capabilities/
    industries/
    labs/
    api/
    layout.tsx
    globals.css
    sitemap.ts
    robots.ts

  components/
    ui/
    layout/
    navigation/
    brand/
    marketing/
    editorial/
    research/
    search/
    forms/
    analytics/
    seo/

  lib/
    content/
    analytics/
    seo/
    security/
    search/
    validation/

  config/
    site.ts
    navigation.ts
    taxonomy.ts

  types/

content/
  intelligence/
  research/
  capabilities/
  industries/
  labs/

public/
  images/
    brand/
    hero/
    editorial/
    research/
  fonts/
  .well-known/

design-references/

docs/

tests/

Adapt this structure to the existing repository rather than creating unnecessary parallel architectures.

## 22. Implementation workflow

Before writing code:

1. Inspect the existing repository.
2. Identify existing routes, content, dependencies, assets and reusable components.
3. Review the current Mathnetica website.
4. Inspect the Halden reference screenshots.
5. Inspect all supplied green technical artwork.
6. Identify existing research and projects worth preserving.
7. Create a migration and redirect plan.
8. Define the visual design system.
9. Document the implementation plan.

Then implement in phases.

Phase 1 — Design foundation

- Typography
- Color tokens
- Global styles
- Grid system
- Theme provider
- Navigation
- Footer
- Reusable components

Phase 2 — Homepage

- Hero
- Mission
- Capabilities
- Research
- Intelligence
- Labs
- Closing section

Phase 3 — Inner pages

- Capabilities
- Industries
- Research
- About
- Contact

Phase 4 — Editorial platform

- MDX
- Intelligence homepage
- Article templates
- Categories
- Topics
- Search
- RSS

Phase 5 — Production readiness

- SEO
- Analytics
- Privacy
- Security
- Accessibility
- Performance
- Automated testing

Phase 6 — Visual refinement

Use browser screenshots to review the implementation at desktop and mobile widths.

Compare the homepage against the Halden visual reference.

Inspect:

- Typography
- Whitespace
- Hero proportions
- Image treatment
- Navigation
- Color balance
- Alignment
- Editorial hierarchy
- Dark mode
- Mobile experience

Iterate until the result feels like a premium, professionally art-directed cybersecurity website.

Do not stop after creating a technically functional but visually generic implementation.

## 23. Documentation and deliverables

Provide:

- Complete working Next.js website
- Reusable design system
- Light and dark themes
- Responsive navigation
- All required pages
- Editorial content architecture
- Search
- SEO configuration
- Analytics integration
- Security configuration
- Automated tests
- README.md
- SECURITY.md
- .env.example
- Deployment instructions
- Editorial publishing guide
- Design system documentation
- Redirect mapping

Run the available lint, type-check, test and production build commands.

Report actual results and unresolved issues.

Do not deploy to production or remove existing content without explicit approval.

## 24. Final creative direction

The most important requirement is visual quality.

The website should look like it was designed for a sophisticated European cybersecurity and advanced technology research organization.

It should be suitable for an audience including:

- Security architects
- CTOs
- Researchers
- Critical infrastructure operators
- Government technology organizations
- Defence technology engineers
- AI infrastructure engineers
- Cybersecurity professionals

The design should be:

Intellectual.
Architectural.
Technical.
Restrained.
Distinctive.
Credible.
Timeless.

Think of Mathnetica as a combination of an advanced security engineering organization, an independent research laboratory and a respected cybersecurity intelligence publication.

Do not make another generic technology website.

Make Mathnetica visually exceptional.

Start by inspecting the repository and reference materials, then proceed with the implementation.
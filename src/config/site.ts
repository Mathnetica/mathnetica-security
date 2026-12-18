export const siteConfig = {
  name: "Mathnetica",
  descriptor: "SECURITY · INTELLIGENCE · RESEARCH",
  title: "Mathnetica — Cybersecurity, Intelligence & Advanced Security Engineering",
  description:
    "Mathnetica is an independent European research and engineering initiative focused on cybersecurity, cryptography and quantum-era security — open to government, defence, research and strategic technology partnerships.",
  url: "https://www.mathnetica.com",
  locale: "en_US",
  location: "Amsterdam, Netherlands",
  email: "research@mathnetica.com",
  links: {
    github: "https://github.com/mathnetica",
    linkedin: "https://www.linkedin.com/company/mathnetica",
  },
  heroLabel: "European security engineering",
  headline: "The science of security.",
  heroLocation: "From Amsterdam.",
  supportingHeadline: "Advancing cybersecurity for the quantum era.",
  editorialStatement: "The science of security.",
  mission:
    "Mathnetica explores and engineers the security foundations required to protect increasingly complex digital, intelligent and autonomous systems — including cryptography and post-quantum readiness for long-lived infrastructure — and seeks collaboration with European institutions, defence organisations, critical infrastructure operators, universities and technology partners.",
} as const;

export type SiteConfig = typeof siteConfig;

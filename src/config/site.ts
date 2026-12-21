export const siteConfig = {
  name: "Mathnetica",
  descriptor: "SECURITY · INTELLIGENCE · RESEARCH",
  title: "Mathnetica — Cybersecurity & Quantum Security Research - Amsterdam",
  description:
    "Amsterdam-based European cybersecurity research and engineering initiative focused on post-quantum cryptography, critical infrastructure and emerging security technologies.",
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

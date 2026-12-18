export type PartnershipDomain = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  focus: string[];
};

export const partnershipDomains: PartnershipDomain[] = [
  {
    slug: "government-defence",
    title: "Government & Defence",
    summary:
      "Open to government contracts, defence programmes and public-sector security engineering engagements.",
    description:
      "Mathnetica welcomes dialogue with European government institutions, defence organisations and NATO-related bodies on cybersecurity, cryptography and quantum-era resilience. We are structured to pursue formal procurement pathways and strategic technology collaborations where our research and engineering focus creates durable value.",
    focus: [
      "Government and public-sector cybersecurity programmes",
      "Defence and high-assurance digital environments",
      "NATO-related and allied security research interests",
      "Procurement-ready research and engineering collaboration",
    ],
  },
  {
    slug: "research-academia",
    title: "Research & Academia",
    summary:
      "Partnerships with universities and research institutes advancing cryptography, AI security and quantum technologies.",
    description:
      "Academic collaboration strengthens the scientific foundations of Mathnetica’s work. We seek joint research, doctoral and postdoctoral engagement, and shared programmes in post-quantum cryptography, cryptographic agility, AI infrastructure security and autonomous systems assurance.",
    focus: [
      "University and research-institute collaboration",
      "Joint publications and technical programmes",
      "Cryptography and quantum-era security research",
      "Talent pathways between research and engineering",
    ],
  },
  {
    slug: "critical-infrastructure",
    title: "Critical Infrastructure",
    summary:
      "Collaboration with operators responsible for energy, transport, communications and national digital resilience.",
    description:
      "Critical infrastructure operators require security architectures that respect operational constraints and national resilience priorities. Mathnetica is open to engineering and research partnerships that harden control planes, strengthen cryptographic foundations and prepare long-lived systems for the quantum era.",
    focus: [
      "Energy, transport and communications operators",
      "National and regional digital resilience programmes",
      "Control-plane and cryptographic hardening",
      "Long-lived system readiness for quantum-capable adversaries",
    ],
  },
  {
    slug: "european-research-innovation",
    title: "European Research & Innovation Programmes",
    summary:
      "Participation in European research, innovation and sovereignty-oriented technology programmes.",
    description:
      "Mathnetica’s long-term ambition includes contribution to European research and innovation frameworks that advance cybersecurity, cryptography, quantum technologies and technological sovereignty. We welcome consortium partners seeking independent engineering depth grounded in mathematics and systems security.",
    focus: [
      "European research and innovation consortia",
      "Cybersecurity and quantum technology programmes",
      "Digital sovereignty and dual-use research themes",
      "Cross-border scientific and engineering collaboration",
    ],
  },
  {
    slug: "industrial-technology",
    title: "Industrial & Technology Partnerships",
    summary:
      "Strategic collaboration with advanced technology companies building secure, sovereign and quantum-ready systems.",
    description:
      "Industrial and technology partnerships extend Mathnetica’s research into applied engineering contexts — from AI platforms and cloud infrastructure to autonomous systems and hybrid classical–quantum stacks. We seek partners who value scientific rigor, European positioning and long-horizon security design.",
    focus: [
      "Advanced technology and deep-tech companies",
      "AI, cloud and autonomous systems security",
      "Hybrid classical–quantum infrastructure",
      "Shared engineering roadmaps and co-development",
    ],
  },
];

export function getPartnershipDomain(slug: string) {
  return partnershipDomains.find((d) => d.slug === slug);
}

export type NavLink = {
  title: string;
  href: string;
  description?: string;
};

export type NavSection = {
  title: string;
  href: string;
  items: NavLink[];
  featured?: NavLink;
};

export const primaryNav: NavSection[] = [
  {
    title: "Capabilities",
    href: "/capabilities",
    items: [
      {
        title: "Cybersecurity Engineering",
        href: "/capabilities/cybersecurity-engineering",
        description: "Engineering-led security for complex digital systems.",
      },
      {
        title: "Critical Infrastructure Security",
        href: "/capabilities/critical-infrastructure-security",
        description: "Protecting systems that cannot afford downtime.",
      },
      {
        title: "AI Security",
        href: "/capabilities/ai-security",
        description: "Securing models, pipelines and intelligent systems.",
      },
      {
        title: "Cryptographic Security",
        href: "/capabilities/cryptographic-security",
        description: "Applied cryptography for modern architectures.",
      },
      {
        title: "Post-Quantum Security",
        href: "/capabilities/post-quantum-security",
        description: "Preparing systems for quantum-capable adversaries.",
      },
      {
        title: "Cloud & Platform Security",
        href: "/capabilities/cloud-platform-security",
        description: "Hardening cloud-native and platform foundations.",
      },
      {
        title: "Autonomous Systems Security",
        href: "/capabilities/autonomous-systems-security",
        description: "Security for autonomous and cyber-physical systems.",
      },
    ],
  },
  {
    title: "Industries",
    href: "/industries",
    items: [
      {
        title: "Critical Infrastructure",
        href: "/industries/critical-infrastructure",
      },
      {
        title: "Government & Public Sector",
        href: "/industries/government-public-sector",
      },
      {
        title: "Defence & Aerospace",
        href: "/industries/defence-aerospace",
      },
      {
        title: "Artificial Intelligence",
        href: "/industries/artificial-intelligence",
      },
      {
        title: "Advanced Computing",
        href: "/industries/advanced-computing",
      },
      {
        title: "Digital Infrastructure",
        href: "/industries/digital-infrastructure",
      },
    ],
  },
  {
    title: "Research",
    href: "/research",
    items: [
      { title: "Research Overview", href: "/research" },
      { title: "Publications", href: "/research/publications" },
      { title: "Research Areas", href: "/research/areas" },
      { title: "Mathnetica Labs", href: "/labs" },
      { title: "Open Source", href: "/open-source" },
    ],
  },
  {
    title: "Intelligence",
    href: "/intelligence",
    items: [
      { title: "Latest Insights", href: "/intelligence" },
      { title: "Cybersecurity News", href: "/intelligence/news" },
      {
        title: "Threat Intelligence",
        href: "/intelligence/topics/cyber-defence",
      },
      { title: "Technical Analysis", href: "/intelligence/analysis" },
      { title: "Security Reports", href: "/intelligence/reports" },
      { title: "All Topics", href: "/intelligence" },
    ],
  },
  {
    title: "About",
    href: "/about",
    items: [
      { title: "About Mathnetica", href: "/about" },
      { title: "Our Mission", href: "/about#mission" },
      { title: "Strategic Ambition", href: "/about#collaboration" },
      {
        title: "Strategic Partnerships",
        href: "/partnerships",
        description:
          "Government, defence, research, infrastructure and industrial collaboration.",
      },
      { title: "Engineering Philosophy", href: "/about#philosophy" },
      { title: "Contact", href: "/contact" },
    ],
  },
];

export const focusAreas = [
  "Critical Infrastructure",
  "AI Security",
  "Cryptography",
  "Quantum Security",
  "Advanced Computing",
] as const;


export const footerNav = {
  capabilities: primaryNav[0].items.slice(0, 6),
  industries: primaryNav[1].items,
  research: primaryNav[2].items,
  intelligence: primaryNav[3].items,
  about: primaryNav[4].items,
} as const;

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
    featured: {
      title: "Post-Quantum Security",
      href: "/capabilities/post-quantum-security",
      description:
        "Cryptographic agility and quantum-era readiness for long-lived systems.",
    },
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
    featured: {
      title: "Defence & Aerospace",
      href: "/industries/defence-aerospace",
      description:
        "Security engineering for defence, aerospace and mission-critical platforms.",
    },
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
    featured: {
      title: "QBridge",
      href: "/labs/qbridge",
      description:
        "Experimental open-source orchestration for hybrid quantum workloads.",
    },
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
    featured: {
      title: "Technical Analysis",
      href: "/intelligence/analysis",
      description:
        "Deep-dive notes on cryptography, infrastructure and emerging threats.",
    },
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
      { title: "Security & Trust", href: "/security" },
      { title: "Contact", href: "/contact" },
    ],
    featured: {
      title: "Strategic Partnerships",
      href: "/partnerships",
      description:
        "Open to government, defence, research and industrial collaboration.",
    },
  },
];

export const focusAreas = [
  "Critical Infrastructure",
  "AI Security",
  "Cryptography",
  "Quantum Security",
  "Advanced Computing",
] as const;

/** Slimmer footer columns — overview + essentials, not full mega-menu mirrors */
export const footerNav = {
  explore: [
    { title: "Capabilities", href: "/capabilities" },
    { title: "Industries", href: "/industries" },
    { title: "Research", href: "/research" },
    { title: "Intelligence", href: "/intelligence" },
    { title: "Mathnetica Labs", href: "/labs" },
  ],
  company: [
    { title: "About", href: "/about" },
    { title: "Partnerships", href: "/partnerships" },
    { title: "Security & Trust", href: "/security" },
    { title: "Contact", href: "/contact" },
  ],
  focus: [
    {
      title: "Post-Quantum Security",
      href: "/capabilities/post-quantum-security",
    },
    {
      title: "Critical Infrastructure",
      href: "/capabilities/critical-infrastructure-security",
    },
    { title: "QBridge", href: "/labs/qbridge" },
    { title: "Open Source", href: "/open-source" },
  ],
} as const;

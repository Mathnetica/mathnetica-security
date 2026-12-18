export const articleCategories = [
  "News",
  "Technical Analysis",
  "Research",
  "Threat Intelligence",
  "Security Reports",
  "Engineering Notes",
  "Opinion",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export const topics = [
  { slug: "cybersecurity", label: "Cybersecurity" },
  { slug: "critical-infrastructure", label: "Critical Infrastructure" },
  { slug: "cyber-defence", label: "Cyber Defence" },
  { slug: "artificial-intelligence", label: "Artificial Intelligence" },
  { slug: "cryptography", label: "Cryptography" },
  { slug: "post-quantum-security", label: "Post-Quantum Security" },
  { slug: "cloud-security", label: "Cloud Security" },
  { slug: "autonomous-systems", label: "Autonomous Systems" },
  { slug: "digital-sovereignty", label: "Digital Sovereignty" },
  { slug: "advanced-computing", label: "Advanced Computing" },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export const maturityLevels = [
  "Experimental",
  "Research",
  "Preview",
  "Published",
] as const;

export type MaturityLevel = (typeof maturityLevels)[number];

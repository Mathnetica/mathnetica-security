import type { ResearchArea } from "@/types/content";

export const researchAreas: ResearchArea[] = [
  {
    slug: "post-quantum-cryptography",
    title: "Post-quantum cryptography",
    summary:
      "Algorithms, migration paths and cryptographic agility for quantum-capable adversaries.",
    description:
      "Post-quantum cryptography is a research priority because long-lived systems must remain confidential and authentic against future cryptanalytic advances. Mathnetica studies migration strategies, hybrid constructions and operational readiness.",
  },
  {
    slug: "cryptographic-agility",
    title: "Cryptographic agility",
    summary:
      "Designing systems that can evolve cryptographic primitives without rewriting the world.",
    description:
      "Cryptographic agility treats algorithm choice as a replaceable property of infrastructure. Research focuses on interfaces, policy controls and upgrade paths that reduce migration risk.",
  },
  {
    slug: "ai-infrastructure-security",
    title: "AI infrastructure security",
    summary:
      "Protecting the platforms that train, serve and orchestrate intelligent systems.",
    description:
      "AI security encompasses models, data pipelines and the infrastructure that stores training data, executes inference and connects autonomous components to operational systems.",
  },
  {
    slug: "software-supply-chain",
    title: "Software supply chain integrity",
    summary:
      "Trusting what we build upon — from dependencies to build systems and provenance.",
    description:
      "Modern software is assembled from interdependent components. Mathnetica researches integrity, attestation and verification approaches that make supply chains observable and trustworthy.",
  },
  {
    slug: "secure-autonomous-systems",
    title: "Secure autonomous systems",
    summary:
      "Security properties for systems that sense, decide and act with limited human oversight.",
    description:
      "Autonomy shifts trust into sensing pipelines, decision logic and actuation. Research explores assurance techniques for these emerging cyber-physical stacks.",
  },
  {
    slug: "digital-sovereignty",
    title: "Digital sovereignty",
    summary:
      "Technical foundations for portable, observable and jurisdiction-aware systems.",
    description:
      "Sovereignty is increasingly a technical design constraint — region, data location, approved providers and organisational policy. Mathnetica explores how architecture can encode these requirements without locking into a single vendor.",
  },
];

export function getResearchArea(slug: string) {
  return researchAreas.find((r) => r.slug === slug);
}

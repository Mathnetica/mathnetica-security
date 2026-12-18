import type { Capability } from "@/types/content";

export const capabilities: Capability[] = [
  {
    slug: "critical-infrastructure-security",
    number: "01",
    title: "Critical Infrastructure Security",
    summary:
      "Security engineering for networks and systems that cannot afford a second of downtime.",
    description:
      "Mathnetica works on the resilience of critical digital and operational systems — mapping attack surfaces, hardening control planes, and designing monitoring architectures suited to environments where availability is non-negotiable.",
    focus: [
      "Architecture review for high-availability environments",
      "Network and control-plane hardening",
      "Resilience and incident readiness",
      "Security for interdependent infrastructure systems",
    ],
  },
  {
    slug: "ai-security",
    number: "02",
    title: "AI & Intelligent Systems Security",
    summary:
      "Protecting models, data pipelines and decision systems against emerging AI-specific threats.",
    description:
      "As intelligent systems move into production infrastructure, security must address model integrity, supply chain risk, adversarial behaviour and the operational boundaries between autonomous components and human oversight.",
    focus: [
      "AI system threat modelling",
      "Model and pipeline integrity",
      "Adversarial robustness assessment",
      "Governance for autonomous decision paths",
    ],
  },
  {
    slug: "cryptographic-security",
    number: "03",
    title: "Cryptography & Quantum Security",
    summary:
      "Applied cryptography and post-quantum readiness for long-lived systems.",
    description:
      "Cryptography underpins trust across digital systems. Mathnetica focuses on cryptographic architecture, agility and migration strategies that keep systems secure as computing capabilities evolve.",
    focus: [
      "Cryptographic architecture review",
      "Protocol and key management design",
      "Post-quantum migration planning",
      "Cryptographic agility strategies",
    ],
  },
  {
    slug: "post-quantum-security",
    number: "03A",
    title: "Post-Quantum Security",
    summary:
      "Preparing systems for quantum-capable adversaries through migration and agility.",
    description:
      "Post-quantum security is a focused research and engineering track within Mathnetica’s broader cryptography practice — covering inventory, hybrid constructions, migration roadmaps and cryptographic agility for long-lived systems.",
    focus: [
      "Cryptographic inventory and risk mapping",
      "Hybrid classical–PQC constructions",
      "Migration roadmaps for long-lived data",
      "Operational readiness for algorithm transitions",
    ],
  },

  {
    slug: "cloud-platform-security",
    number: "04",
    title: "Cloud & Platform Security",
    summary:
      "Hardening cloud-native platforms, identity boundaries and multi-tenant control planes.",
    description:
      "Modern platforms concentrate trust in identity, orchestration and shared services. Mathnetica helps organisations design secure cloud and platform foundations without sacrificing operational clarity.",
    focus: [
      "Identity and access architecture",
      "Kubernetes and platform hardening",
      "Secure multi-cloud patterns",
      "Observability for security-critical control planes",
    ],
  },
  {
    slug: "cybersecurity-engineering",
    number: "05",
    title: "Cyber Defence & Resilience",
    summary:
      "Engineering-led defence that treats resilience as a designed property, not a reaction.",
    description:
      "Effective cyber defence combines detection, response readiness and architectural choices that limit blast radius. Mathnetica approaches defence as an engineering discipline grounded in systems thinking.",
    focus: [
      "Detection architecture",
      "Incident response readiness",
      "Blast-radius reduction",
      "Continuous security validation",
    ],
  },
  {
    slug: "autonomous-systems-security",
    number: "06",
    title: "Autonomous Systems Security",
    summary:
      "Security for cyber-physical and autonomous systems operating beyond traditional IT boundaries.",
    description:
      "Autonomous platforms introduce new trust boundaries between sensing, decision-making and actuation. Mathnetica researches and engineers security approaches suited to these emerging systems.",
    focus: [
      "Trust boundaries in autonomous stacks",
      "Secure sensing and actuation paths",
      "Safety–security co-design",
      "Operational assurance for autonomous fleets",
    ],
  },
];

/** Core six capabilities shown on homepage and primary listing. */
export const coreCapabilities = capabilities.filter(
  (c) => !["post-quantum-security"].includes(c.slug),
);

export function getCapability(slug: string) {
  return capabilities.find((c) => c.slug === slug);
}


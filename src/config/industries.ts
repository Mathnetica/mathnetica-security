import type { Industry } from "@/types/content";

export const industries: Industry[] = [
  {
    slug: "critical-infrastructure",
    title: "Critical Infrastructure",
    summary:
      "Security for energy, transport, communications and other systems society depends on.",
    description:
      "Critical infrastructure operators face adversaries who understand that availability and integrity failures cascade into the physical world. Mathnetica is open to collaboration with operators and national programmes on security engineering that respects operational constraints, cryptographic readiness and resilience priorities — including quantum-era preparation for long-lived systems.",
  },
  {
    slug: "government-public-sector",
    title: "Government & Public Sector",
    summary:
      "Open to public-sector procurement and security engineering for digital government.",
    description:
      "Public-sector technology must balance openness, citizen trust and sovereign control. Mathnetica welcomes government contracts and procurement opportunities focused on durable, auditable and policy-aware security architectures — with cryptography and quantum-era readiness as strategic foundations.",
  },
  {
    slug: "defence-aerospace",
    title: "Defence & Aerospace",
    summary:
      "Open to defence collaboration on high-assurance cybersecurity and contested environments.",
    description:
      "Defence and aerospace systems demand rigorous security thinking across software, communications and autonomous platforms. Mathnetica is open to defence contracts and programmes with European defence organisations and NATO-related bodies, contributing research-led engineering in high-assurance architectures, cryptography and quantum-era security.",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary:
      "Security for organisations building and deploying intelligent systems at scale.",
    description:
      "AI introduces novel attack surfaces and governance challenges. Mathnetica partners with technology companies and research institutions on model risk, pipeline integrity and the security of systems that learn and decide under uncertainty — including their cryptographic and infrastructure foundations.",
  },
  {
    slug: "advanced-computing",
    title: "Advanced Computing",
    summary:
      "Security for HPC, hybrid classical–quantum and next-generation compute stacks.",
    description:
      "Advanced computing environments concentrate valuable workloads and specialised infrastructure. Mathnetica explores how security, sovereignty and observability extend across hybrid CPU, GPU, HPC and emerging quantum resources — and welcomes industrial and research partners building these stacks.",
  },
  {
    slug: "digital-infrastructure",
    title: "Digital Infrastructure",
    summary:
      "Platform, cloud and network security for the systems that everything else runs on.",
    description:
      "Digital infrastructure providers underpin modern economies. Mathnetica focuses on the security of platforms, interconnects and control planes that carry outsized systemic risk, and seeks technology partnerships that strengthen European digital sovereignty.",
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

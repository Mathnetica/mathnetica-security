import type { LabProject } from "@/types/content";

export const labProjects: LabProject[] = [
  {
    slug: "qbridge",
    title: "QBridge",
    summary:
      "Experimental open-source orchestration for hybrid quantum workloads.",
    description:
      "QBridge explores quantum execution as an infrastructure workload — portable definitions, provider abstraction and lifecycle management for hybrid classical–quantum systems.",
    maturity: "Experimental",
    href: "https://github.com/mathnetica",
  },
  {
    slug: "cuda-q-tools",
    title: "Mathnetica Tools for CUDA-Q",
    summary:
      "Independent Preview extension for running CUDA-Q programs in VS Code and Cursor.",
    description:
      "Mathnetica Tools for CUDA-Q helps developers run CUDA-Q programs, inspect environments, select targets and work with notebooks directly in VS Code and Cursor.",
    maturity: "Preview",
  },
  {
    slug: "hybrid-control-layer",
    title: "Hybrid Control Layer",
    summary:
      "Research into a quantum-aware control layer above cloud, Kubernetes and HPC.",
    description:
      "A research programme into hybrid workflow orchestration, workload placement, infrastructure automation, policy and sovereignty, observability and cost awareness across cloud, Kubernetes and HPC.",
    maturity: "Research",
  },
];

export function getLabProject(slug: string) {
  return labProjects.find((p) => p.slug === slug);
}

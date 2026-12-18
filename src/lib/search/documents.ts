import { capabilities } from "@/config/capabilities";
import { industries } from "@/config/industries";
import { labProjects } from "@/config/labs";
import { researchAreas } from "@/config/research";
import { getPublishedArticles } from "@/lib/content/articles";
import {
  dedupeSearchDocuments,
  type SearchDocument,
} from "@/lib/search/types";

export type { SearchDocument } from "@/lib/search/types";
export { dedupeSearchDocuments, normalizeSearchHref } from "@/lib/search/types";

const pageDocuments: SearchDocument[] = [
  {
    id: "page-capabilities",
    title: "Capabilities",
    description: "Security engineering across critical systems",
    href: "/capabilities",
    type: "Page",
  },
  {
    id: "page-industries",
    title: "Industries",
    description: "Sectors Mathnetica engages with",
    href: "/industries",
    type: "Page",
  },
  {
    id: "page-research",
    title: "Research",
    description: "Research directions and publications",
    href: "/research",
    type: "Page",
  },
  {
    id: "page-intelligence",
    title: "Intelligence",
    description: "Signals from a changing world",
    href: "/intelligence",
    type: "Page",
  },
  {
    id: "page-labs",
    title: "Mathnetica Labs",
    description: "Experimental engineering and open source",
    href: "/labs",
    type: "Page",
  },
  {
    id: "page-partnerships",
    title: "Strategic Partnerships",
    description:
      "Government, defence, research, infrastructure and industrial collaboration",
    href: "/partnerships",
    type: "Page",
  },
  {
    id: "page-about",
    title: "About Mathnetica",
    description: "Mission and engineering philosophy",
    href: "/about",
    type: "Page",
  },
  {
    id: "page-contact",
    title: "Contact",
    description: "Government, defence, research and partnership enquiries",
    href: "/contact",
    type: "Page",
  },
  {
    id: "page-security",
    title: "Security & Trust",
    description: "Responsible disclosure and security engineering principles",
    href: "/security",
    type: "Page",
  },
];

export function buildSearchDocuments(): SearchDocument[] {
  const articles = getPublishedArticles().map((article) => ({
    id: `article-${article.slug}`,
    title: article.title,
    description: article.excerpt,
    href: `/intelligence/${article.slug}`,
    type: article.category,
  }));

  const capabilityDocs = capabilities.map((c) => ({
    id: `capability-${c.slug}`,
    title: c.title,
    description: c.summary,
    href: `/capabilities/${c.slug}`,
    type: "Capability",
  }));

  const researchDocs = researchAreas.map((r) => ({
    id: `research-${r.slug}`,
    title: r.title,
    description: r.summary,
    href: `/research/${r.slug}`,
    type: "Research",
  }));

  const industryDocs = industries.map((i) => ({
    id: `industry-${i.slug}`,
    title: i.title,
    description: i.summary,
    href: `/industries/${i.slug}`,
    type: "Industry",
  }));

  const labDocs = labProjects.map((p) => ({
    id: `lab-${p.slug}`,
    title: p.title,
    description: p.summary,
    href: `/labs/${p.slug}`,
    type: "Lab",
  }));

  return dedupeSearchDocuments([
    ...pageDocuments,
    ...capabilityDocs,
    ...researchDocs,
    ...industryDocs,
    ...labDocs,
    ...articles,
  ]);
}

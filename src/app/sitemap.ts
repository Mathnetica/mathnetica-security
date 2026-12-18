import type { MetadataRoute } from "next";
import { capabilities } from "@/config/capabilities";
import { industries } from "@/config/industries";
import { labProjects } from "@/config/labs";
import { researchAreas } from "@/config/research";
import { topics } from "@/config/taxonomy";
import { siteConfig } from "@/config/site";
import { getPublishedArticles } from "@/lib/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  // Static routes — omit lastModified rather than inventing deployment timestamps
  const staticRoutes = [
    "",
    "/capabilities",
    "/industries",
    "/research",
    "/research/publications",
    "/research/areas",
    "/intelligence",
    "/intelligence/analysis",
    "/labs",
    "/open-source",
    "/about",
    "/partnerships",
    "/contact",
    "/security",
    "/privacy",
    "/cookies",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
  }));

  const dynamic = [
    ...capabilities.map((c) => ({
      url: `${base}/capabilities/${c.slug}`,
    })),
    ...industries.map((i) => ({
      url: `${base}/industries/${i.slug}`,
    })),
    ...researchAreas.map((r) => ({
      url: `${base}/research/${r.slug}`,
    })),
    ...labProjects.map((p) => ({
      url: `${base}/labs/${p.slug}`,
    })),
    ...topics.map((t) => ({
      url: `${base}/intelligence/topics/${t.slug}`,
    })),
    ...getPublishedArticles().map((a) => ({
      url: `${base}/intelligence/${a.slug}`,
      lastModified: new Date(a.updatedAt ?? a.publishedAt),
    })),
  ];

  return [...staticRoutes, ...dynamic];
}

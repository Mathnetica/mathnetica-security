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
  const staticRoutes = [
    "",
    "/capabilities",
    "/industries",
    "/research",
    "/research/publications",
    "/research/areas",
    "/intelligence",
    "/intelligence/news",
    "/intelligence/analysis",
    "/intelligence/reports",
    "/labs",
    "/open-source",
    "/about",
    "/partnerships",
    "/contact",
    "/search",
    "/privacy",
    "/cookies",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const dynamic = [
    ...capabilities.map((c) => ({
      url: `${base}/capabilities/${c.slug}`,
      lastModified: new Date(),
    })),
    ...industries.map((i) => ({
      url: `${base}/industries/${i.slug}`,
      lastModified: new Date(),
    })),
    ...researchAreas.map((r) => ({
      url: `${base}/research/${r.slug}`,
      lastModified: new Date(),
    })),
    ...labProjects.map((p) => ({
      url: `${base}/labs/${p.slug}`,
      lastModified: new Date(),
    })),
    ...topics.map((t) => ({
      url: `${base}/intelligence/topics/${t.slug}`,
      lastModified: new Date(),
    })),
    ...getPublishedArticles()
      .filter((a) => !a.sample)
      .map((a) => ({
        url: `${base}/intelligence/${a.slug}`,
        lastModified: new Date(a.updatedAt ?? a.publishedAt),
      })),
  ];

  return [...staticRoutes, ...dynamic];
}

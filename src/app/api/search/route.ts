import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/content/articles";
import { capabilities } from "@/config/capabilities";
import { researchAreas } from "@/config/research";

export async function GET() {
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

  return NextResponse.json({
    documents: [...articles, ...capabilityDocs, ...researchDocs],
  });
}

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { articleFrontmatterSchema } from "@/lib/validation/article";
import type { Article } from "@/types/content";
import type { ArticleCategory, TopicSlug } from "@/config/taxonomy";

const contentDir = path.join(process.cwd(), "content/intelligence");

function readArticlesFromDisk(): Article[] {
  if (!fs.existsSync(contentDir)) return [];

  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".mdx"));
  const articles: Article[] = [];

  for (const filename of files) {
    const raw = fs.readFileSync(path.join(contentDir, filename), "utf8");
    const { data, content } = matter(raw);
    const parsed = articleFrontmatterSchema.safeParse(data);
    if (!parsed.success) {
      console.warn(`Invalid frontmatter in ${filename}`, parsed.error.flatten());
      continue;
    }
    const stats = readingTime(content);
    articles.push({
      ...parsed.data,
      tags: parsed.data.tags as TopicSlug[],
      content,
      readingTime: stats.text,
      readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
    });
  }

  return articles.sort((a, b) => {
    const dateDelta =
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    if (dateDelta !== 0) return dateDelta;
    if (a.series && a.series === b.series) {
      return (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0);
    }
    return a.title.localeCompare(b.title);
  });
}

/** All on-disk articles, optionally including drafts. */
export function getAllArticles(options?: { includeDrafts?: boolean }) {
  const articles = readArticlesFromDisk();
  if (options?.includeDrafts) return articles;
  return articles.filter((a) => !a.draft);
}

/**
 * Public catalogue content — excludes drafts and samples.
 * Use for homepage, listings, search, RSS and related articles.
 */
export function getPublishedArticles() {
  return getAllArticles({ includeDrafts: false }).filter((a) => !a.sample);
}

/**
 * Resolve by slug for page routes. Includes sample articles (noindex)
 * so legacy/demo URLs remain reachable during migration.
 */
export function getArticleBySlug(slug: string) {
  return getAllArticles({ includeDrafts: false }).find((a) => a.slug === slug);
}

/** Slugs that should be statically generated (published + sample, not drafts). */
export function getRoutableArticles() {
  return getAllArticles({ includeDrafts: false });
}

export function getFeaturedArticle() {
  return (
    getPublishedArticles().find((a) => a.featured) ?? getPublishedArticles()[0]
  );
}

export function getArticlesByCategory(category: ArticleCategory) {
  return getPublishedArticles().filter((a) => a.category === category);
}

export function getArticlesByTopic(topic: TopicSlug) {
  return getPublishedArticles().filter((a) => a.tags.includes(topic));
}

export function getSeriesArticles(series: string) {
  return getPublishedArticles()
    .filter((article) => article.series === series)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}

export function getRelatedArticles(slug: string, limit = 3) {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const published = getPublishedArticles().filter((a) => a.slug !== slug);
  const seriesPeers = current.series
    ? published
        .filter((a) => a.series === current.series)
        .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0))
    : [];
  const remainder = published
    .filter((a) => a.series !== current.series)
    .map((a) => ({
      article: a,
      score: a.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.article);

  return [...seriesPeers, ...remainder].slice(0, limit);
}

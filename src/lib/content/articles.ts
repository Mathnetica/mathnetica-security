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

  return articles.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getAllArticles(options?: { includeDrafts?: boolean }) {
  const articles = readArticlesFromDisk();
  if (options?.includeDrafts) return articles;
  return articles.filter((a) => !a.draft);
}

export function getPublishedArticles() {
  return getAllArticles({ includeDrafts: false });
}

export function getArticleBySlug(slug: string) {
  return getPublishedArticles().find((a) => a.slug === slug);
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

export function getRelatedArticles(slug: string, limit = 3) {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  return getPublishedArticles()
    .filter((a) => a.slug !== slug)
    .map((a) => ({
      article: a,
      score: a.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.article);
}

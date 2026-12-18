import { describe, expect, it } from "vitest";
import {
  getAllArticles,
  getPublishedArticles,
  getArticleBySlug,
} from "@/lib/content/articles";

describe("article repository", () => {
  it("excludes drafts from published articles", () => {
    const published = getPublishedArticles();
    expect(published.every((a) => !a.draft)).toBe(true);
    expect(published.find((a) => a.slug === "draft-internal-notes")).toBeUndefined();
  });

  it("includes drafts when requested", () => {
    const all = getAllArticles({ includeDrafts: true });
    expect(all.some((a) => a.slug === "draft-internal-notes")).toBe(true);
  });

  it("loads sample published articles by slug", () => {
    const article = getArticleBySlug("sample-resilience-engineering");
    expect(article?.title).toContain("Resilience");
    expect(article?.readingMinutes).toBeGreaterThan(0);
  });
});

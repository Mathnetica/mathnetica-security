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

  it("excludes sample articles from published listings", () => {
    const published = getPublishedArticles();
    expect(published.every((a) => !a.sample)).toBe(true);
    expect(
      published.find((a) => a.slug === "sample-resilience-engineering"),
    ).toBeUndefined();
  });

  it("includes drafts when requested", () => {
    const all = getAllArticles({ includeDrafts: true });
    expect(all.some((a) => a.slug === "draft-internal-notes")).toBe(true);
  });

  it("resolves sample articles by slug for direct routes", () => {
    const article = getArticleBySlug("sample-resilience-engineering");
    expect(article?.title).toContain("Resilience");
    expect(article?.sample).toBe(true);
    expect(article?.readingMinutes).toBeGreaterThan(0);
  });
});

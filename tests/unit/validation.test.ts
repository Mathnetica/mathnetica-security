import { describe, expect, it } from "vitest";
import {
  articleFrontmatterSchema,
  contactFormSchema,
} from "@/lib/validation/article";

describe("articleFrontmatterSchema", () => {
  it("accepts valid article metadata", () => {
    const result = articleFrontmatterSchema.safeParse({
      title: "Test",
      slug: "test",
      description: "Desc",
      excerpt: "Excerpt",
      author: "Editorial",
      publishedAt: "2026-01-01",
      category: "News",
      tags: ["cybersecurity"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid category", () => {
    const result = articleFrontmatterSchema.safeParse({
      title: "Test",
      slug: "test",
      description: "Desc",
      excerpt: "Excerpt",
      author: "Editorial",
      publishedAt: "2026-01-01",
      category: "NotACategory",
      tags: [],
    });
    expect(result.success).toBe(false);
  });
});

describe("contactFormSchema", () => {
  it("requires a sufficiently long message", () => {
    const result = contactFormSchema.safeParse({
      name: "Ada",
      organization: "Example",
      email: "ada@example.com",
      interest: "AI Security",
      message: "Too short",
    });
    expect(result.success).toBe(false);
  });
});

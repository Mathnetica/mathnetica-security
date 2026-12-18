import { describe, expect, it } from "vitest";
import { buildSearchDocuments } from "@/lib/search/documents";
import {
  dedupeSearchDocuments,
  normalizeSearchHref,
} from "@/lib/search/types";

describe("search documents", () => {
  it("normalizes trailing slashes for dedupe keys", () => {
    expect(normalizeSearchHref("/capabilities/")).toBe("/capabilities");
    expect(normalizeSearchHref("/")).toBe("/");
  });

  it("deduplicates by href keeping the first entry", () => {
    const docs = dedupeSearchDocuments([
      {
        id: "a",
        title: "Post-Quantum Security",
        description: "Capability",
        href: "/capabilities/post-quantum-security",
        type: "Capability",
      },
      {
        id: "b",
        title: "Post-Quantum Security",
        description: "Duplicate",
        href: "/capabilities/post-quantum-security/",
        type: "Page",
      },
    ]);
    expect(docs).toHaveLength(1);
    expect(docs[0]?.id).toBe("a");
  });

  it("builds an index without duplicate hrefs", () => {
    const docs = buildSearchDocuments();
    const hrefs = docs.map((d) => normalizeSearchHref(d.href));
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("excludes sample article paths from the public index", () => {
    const docs = buildSearchDocuments();
    expect(
      docs.some((d) => d.href.includes("sample-resilience-engineering")),
    ).toBe(false);
  });

  it("includes labs and QBridge", () => {
    const docs = buildSearchDocuments();
    expect(docs.some((d) => d.href === "/labs/qbridge")).toBe(true);
  });
});

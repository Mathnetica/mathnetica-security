export type SearchDocument = {
  id: string;
  title: string;
  description: string;
  href: string;
  type: string;
};

/** Normalize href for deduplication (trailing slash, case). */
export function normalizeSearchHref(href: string) {
  return href.replace(/\/+$/, "").toLowerCase() || "/";
}

export function dedupeSearchDocuments(
  documents: SearchDocument[],
): SearchDocument[] {
  const seen = new Set<string>();
  const result: SearchDocument[] = [];
  for (const doc of documents) {
    const key = normalizeSearchHref(doc.href);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(doc);
  }
  return result;
}

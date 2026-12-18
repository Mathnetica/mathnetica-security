import Link from "next/link";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { capabilities } from "@/config/capabilities";
import { researchAreas } from "@/config/research";
import { getPublishedArticles } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Search",
  description: "Search Mathnetica capabilities, research and intelligence.",
  path: "/search",
});

function matches(query: string, ...fields: string[]) {
  const q = query.toLowerCase();
  return fields.some((f) => f.toLowerCase().includes(q));
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  const articles = getPublishedArticles()
    .filter((a) => matches(query, a.title, a.excerpt, a.category))
    .map((a) => ({
      title: a.title,
      href: `/intelligence/${a.slug}`,
      type: a.category,
    }));

  const capabilityHits = capabilities
    .filter((c) => matches(query, c.title, c.summary))
    .map((c) => ({
      title: c.title,
      href: `/capabilities/${c.slug}`,
      type: "Capability",
    }));

  const researchHits = researchAreas
    .filter((r) => matches(query, r.title, r.summary))
    .map((r) => ({
      title: r.title,
      href: `/research/${r.slug}`,
      type: "Research",
    }));

  const results = query
    ? [...capabilityHits, ...researchHits, ...articles]
    : [];

  return (
    <>
      <PageHero
        label="Search"
        title={query ? `Results for “${query}”` : "Search Mathnetica."}
        description="Use Cmd/Ctrl + K anywhere for the quick search dialog."
      />
      <Container className="py-12">
        <form className="mb-10">
          <label htmlFor="q" className="text-label mb-2 block">
            Query
          </label>
          <input
            id="q"
            name="q"
            defaultValue={query}
            className="h-12 w-full max-w-xl border border-border bg-surface px-4 text-sm outline-none focus:border-foreground"
            placeholder="Capabilities, research, articles…"
          />
        </form>
        {!query ? (
          <p className="text-sm text-muted">Enter a query to search.</p>
        ) : results.length === 0 ? (
          <p className="text-sm text-muted">No results found.</p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {results.map((result) => (
              <li key={result.href} className="py-4">
                <p className="text-label mb-1">{result.type}</p>
                <Link href={result.href} className="font-display hover:text-primary">
                  {result.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}

import Link from "next/link";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { buildSearchDocuments } from "@/lib/search/documents";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Search",
  description: "Search Mathnetica capabilities, research and intelligence.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const documents = buildSearchDocuments();

  const results = query
    ? documents.filter((doc) =>
        [doc.title, doc.description, doc.type].some((field) =>
          field.toLowerCase().includes(query),
        ),
      )
    : [];

  return (
    <>
      <PageHero
        label="Search"
        title={query ? `Results for “${q.trim()}”` : "Search Mathnetica."}
        description="Use Cmd/Ctrl + K anywhere for the quick search dialog."
      />
      <Container className="py-12">
        <form className="mb-10" role="search">
          <label htmlFor="q" className="text-label mb-2 block">
            Query
          </label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            className="h-12 w-full max-w-xl border border-border bg-surface px-4 text-sm outline-none focus:border-foreground focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="quantum, cryptography, QBridge, defence…"
            autoComplete="off"
          />
        </form>
        {!query ? (
          <p className="text-sm text-muted">
            Enter a query to search capabilities, research and intelligence.
          </p>
        ) : results.length === 0 ? (
          <div className="space-y-3 text-sm text-muted">
            <p>No results for “{q.trim()}”.</p>
            <p>
              Try{" "}
              <Link href="/search?q=quantum" className="underline underline-offset-4">
                quantum
              </Link>
              ,{" "}
              <Link
                href="/search?q=cryptography"
                className="underline underline-offset-4"
              >
                cryptography
              </Link>
              ,{" "}
              <Link href="/search?q=QBridge" className="underline underline-offset-4">
                QBridge
              </Link>{" "}
              or{" "}
              <Link href="/search?q=defence" className="underline underline-offset-4">
                defence
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {results.map((result) => (
              <li key={result.id} className="py-4">
                <p className="text-label mb-1">{result.type}</p>
                <Link
                  href={result.href}
                  className="font-display hover:text-primary"
                >
                  {result.title}
                </Link>
                <p className="mt-1 max-w-2xl text-sm text-muted">
                  {result.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}

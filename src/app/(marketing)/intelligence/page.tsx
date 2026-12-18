import Link from "next/link";
import { ArticleCard } from "@/components/editorial/article-card";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { topics } from "@/config/taxonomy";
import { getPublishedArticles } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Intelligence",
  description:
    "Mathnetica Intelligence — cybersecurity news, technical analysis, research notes and security reports.",
  path: "/intelligence",
});

export default function IntelligencePage() {
  const articles = getPublishedArticles();
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured?.slug);

  return (
    <>
      <PageHero
        label="Intelligence"
        title="Signals from a changing world."
        description="An editorial portal for cybersecurity research, technical analysis and security engineering notes."
      />
      <Container className="py-12">
        <div className="mb-10 flex flex-wrap gap-x-5 gap-y-2 border-b border-border pb-6 text-sm">
          <Link href="/intelligence/news" className="hover:text-primary">
            News
          </Link>
          <Link href="/intelligence/analysis" className="hover:text-primary">
            Analysis
          </Link>
          <Link href="/intelligence/reports" className="hover:text-primary">
            Reports
          </Link>
          <Link href="/feed.xml" className="hover:text-primary">
            RSS
          </Link>
        </div>

        {featured ? (
          <article className="mb-12 border border-border p-6 md:p-10">
            <p className="text-label mb-3">
              Featured · {featured.category}
            </p>
            <h2 className="font-display text-3xl tracking-tight md:text-4xl">
              <Link
                href={`/intelligence/${featured.slug}`}
                className="hover:text-primary"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              {featured.excerpt}
            </p>
            <p className="mt-6 font-mono text-xs text-muted">
              {formatDate(featured.publishedAt)} · {featured.readingTime}
            </p>
          </article>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="text-label mb-2">Latest</h3>
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
            {rest.length === 0 && !featured ? (
              <div className="space-y-3 py-8 text-sm text-muted">
                <p>Intelligence publications are forthcoming.</p>
                <p>
                  Until original research notes are published, explore{" "}
                  <Link
                    href="/research"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    research directions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/labs"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    Mathnetica Labs
                  </Link>
                  .
                </p>
              </div>
            ) : null}
          </div>
          <aside className="lg:col-span-4">
            <h3 className="text-label mb-4">Topics</h3>
            <ul className="divide-y divide-border border-y border-border">
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/intelligence/topics/${topic.slug}`}
                    className="block py-3 text-sm hover:text-primary"
                  >
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </>
  );
}

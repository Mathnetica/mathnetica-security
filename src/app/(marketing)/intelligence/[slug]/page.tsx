import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { MdxContent } from "@/components/editorial/mdx";
import { SeriesNav } from "@/components/editorial/series-nav";
import { ShareLinks } from "@/components/editorial/share-links";
import { Container } from "@/components/ui/container";
import {
  getArticleBySlug,
  getRelatedArticles,
  getRoutableArticles,
  getSeriesArticles,
} from "@/lib/content/articles";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { createMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getRoutableArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return createMetadata({
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.description,
    path: `/intelligence/${article.slug}`,
    type: "article",
    noIndex: article.sample || article.draft,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const related = getRelatedArticles(article.slug);
  const seriesArticles = article.series
    ? getSeriesArticles(article.series)
    : [];

  return (
    <Container className="py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd(article),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Intelligence", path: "/intelligence" },
              { name: article.title, path: `/intelligence/${article.slug}` },
            ]),
          ]),
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Intelligence", href: "/intelligence" },
          { label: article.title },
        ]}
      />
      <header className="mx-auto max-w-[720px]">
        <p className="text-label mb-4">
          {article.seriesTitle
            ? `${article.seriesTitle} · ${article.seriesPart ?? article.category}`
            : article.category}
        </p>
        <h1 className="text-display text-[clamp(2rem,4vw,3.25rem)]">
          {article.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted">
          {article.excerpt}
        </p>
        <p className="mt-6 font-mono text-xs tracking-wide text-muted">
          {article.author} · {formatDate(article.publishedAt)}
          {article.updatedAt
            ? ` · Updated ${formatDate(article.updatedAt)}`
            : ""}{" "}
          · {article.readingTime}
        </p>
        <div className="mt-6">
          <ShareLinks slug={article.slug} title={article.title} />
        </div>
      </header>
      <SeriesNav current={article} articles={seriesArticles} />
      <article className="prose-article mt-12">
        <MdxContent source={article.content} />
      </article>
      <SeriesNav current={article} articles={seriesArticles} />
      {related.length > 0 ? (
        <aside className="mx-auto mt-16 max-w-[720px] border-t border-border pt-10">
          <h2 className="font-display text-xl tracking-tight">Related</h2>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/intelligence/${item.slug}`}
                  className="text-sm hover:text-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </Container>
  );
}

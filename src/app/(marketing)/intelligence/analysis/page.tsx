import { ArticleCard } from "@/components/editorial/article-card";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { getArticlesByCategory } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Technical Analysis",
  description: "Technical analysis from Mathnetica Intelligence.",
  path: "/intelligence/analysis",
});

export default function AnalysisPage() {
  const analysis = getArticlesByCategory("Technical Analysis");
  const notes = getArticlesByCategory("Engineering Notes");
  const articles = [...analysis, ...notes].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <>
      <PageHero
        label="Intelligence / Analysis"
        title="Technical analysis."
        description="Deep-dive notes on cryptography, infrastructure security and engineering practice."
      />
      <Container className="py-12">
        {articles.length === 0 ? (
          <p className="text-sm text-muted">
            Technical analysis is forthcoming. See the Intelligence portal for
            current publications.
          </p>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))
        )}
      </Container>
    </>
  );
}

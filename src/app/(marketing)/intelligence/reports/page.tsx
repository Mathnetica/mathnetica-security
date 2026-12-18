import { ArticleCard } from "@/components/editorial/article-card";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { getArticlesByCategory } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Security Reports",
  description: "Security reports from Mathnetica Intelligence.",
  path: "/intelligence/reports",
});

export default function ReportsPage() {
  const articles = [
    ...getArticlesByCategory("Security Reports"),
    ...getArticlesByCategory("Threat Intelligence"),
  ];

  return (
    <>
      <PageHero
        label="Intelligence / Reports"
        title="Security reports."
        description="Longer-form security reports and threat intelligence publications."
      />
      <Container className="py-12">
        {articles.length === 0 ? (
          <p className="text-sm text-muted">
            Security reports are forthcoming. See Analysis for current technical
            writing.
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

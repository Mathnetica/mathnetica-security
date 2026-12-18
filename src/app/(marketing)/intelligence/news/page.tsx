import { ArticleCard } from "@/components/editorial/article-card";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { getArticlesByCategory } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Cybersecurity News",
  description: "Cybersecurity news from Mathnetica Intelligence.",
  path: "/intelligence/news",
});

export default function NewsPage() {
  const articles = getArticlesByCategory("News");
  return (
    <>
      <PageHero
        label="Intelligence / News"
        title="Cybersecurity news."
        description="Cybersecurity news and developments tracked by Mathnetica Intelligence."
      />
      <Container className="py-12">
        {articles.length === 0 ? (
          <p className="text-sm text-muted">
            News coverage is forthcoming. See Analysis for current technical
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

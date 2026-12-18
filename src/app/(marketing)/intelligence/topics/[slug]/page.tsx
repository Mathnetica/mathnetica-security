import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/editorial/article-card";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { topics } from "@/config/taxonomy";
import { getArticlesByTopic } from "@/lib/content/articles";
import { createMetadata } from "@/lib/seo/metadata";
import type { TopicSlug } from "@/config/taxonomy";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) return {};
  return createMetadata({
    title: topic.label,
    description: `Mathnetica Intelligence articles on ${topic.label}.`,
    path: `/intelligence/topics/${topic.slug}`,
  });
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const articles = getArticlesByTopic(topic.slug as TopicSlug);

  return (
    <>
      <PageHero
        label="Topic"
        title={topic.label}
        description={`Articles tagged ${topic.label}.`}
      />
      <Container className="py-12">
        {articles.length === 0 ? (
          <p className="text-sm text-muted">No articles in this topic yet.</p>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))
        )}
      </Container>
    </>
  );
}

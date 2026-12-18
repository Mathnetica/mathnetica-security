import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/types/content";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="border-b border-border py-7">
      <p className="text-label mb-2">{article.category}</p>
      <h2 className="font-display text-xl tracking-tight">
        <Link
          href={`/intelligence/${article.slug}`}
          className="hover:text-primary"
        >
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        {article.excerpt}
      </p>
      <p className="mt-4 font-mono text-[11px] tracking-wide text-muted">
        {formatDate(article.publishedAt)} · {article.readingTime} ·{" "}
        {article.author}
      </p>
    </article>
  );
}

import Link from "next/link";
import type { Article } from "@/types/content";

const roman = ["I", "II", "III", "IV", "V"];

export function SeriesNav({
  current,
  articles,
}: {
  current: Article;
  articles: Article[];
}) {
  if (!current.series || articles.length === 0) return null;

  const index = articles.findIndex((article) => article.slug === current.slug);
  const previous = index > 0 ? articles[index - 1] : undefined;
  const next = index >= 0 ? articles[index + 1] : undefined;

  return (
    <nav
      aria-label={`${current.seriesTitle ?? "Research series"} navigation`}
      className="mx-auto mt-10 max-w-[720px] border-y border-border py-5"
    >
      <p className="text-label mb-4">
        {current.seriesTitle ?? current.series}
      </p>
      <ol className="grid gap-3 sm:grid-cols-3">
        {articles.map((article, articleIndex) => {
          const isCurrent = article.slug === current.slug;
          return (
            <li key={article.slug}>
              {isCurrent ? (
                <p className="border border-border bg-surface px-3 py-3">
                  <span className="font-mono text-[0.7rem] tracking-wide text-primary">
                    {roman[articleIndex] ?? articleIndex + 1} —{" "}
                    {article.seriesPart}
                  </span>
                  <span className="mt-2 block text-sm leading-snug text-foreground">
                    {article.title}
                  </span>
                </p>
              ) : (
                <Link
                  href={`/intelligence/${article.slug}`}
                  className="block border border-transparent px-3 py-3 hover:border-border hover:bg-surface"
                >
                  <span className="font-mono text-[0.7rem] tracking-wide text-muted">
                    {roman[articleIndex] ?? articleIndex + 1} —{" "}
                    {article.seriesPart}
                  </span>
                  <span className="mt-2 block text-sm leading-snug">
                    {article.title}
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      {(previous || next) && (
        <div className="mt-5 flex flex-col gap-3 text-sm sm:flex-row sm:justify-between">
          {previous ? (
            <Link
              href={`/intelligence/${previous.slug}`}
              className="text-muted hover:text-primary"
            >
              Previous: {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/intelligence/${next.slug}`}
              className="text-muted hover:text-primary sm:text-right"
            >
              Next: {next.title}
            </Link>
          ) : null}
        </div>
      )}
    </nav>
  );
}

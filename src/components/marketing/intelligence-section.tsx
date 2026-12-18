import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionIndex } from "@/components/ui/figure-meta";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/types/content";

export function IntelligenceSection({ articles }: { articles: Article[] }) {
  const [featured, ...rest] = articles;
  const latest = rest.slice(0, 4);

  return (
    <section className="border-b border-border">
      <div className="container-site py-12 lg:py-14">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionIndex index="05" label="Intelligence" className="mb-4" />
            <h2 className="text-display max-w-[14ch] text-[clamp(1.85rem,3.2vw,2.75rem)]">
              Signals from a changing world.
            </h2>
          </div>
          <Link
            href="/intelligence"
            className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
          >
            Open Intelligence portal
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {featured ? (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <article className="border border-border p-6 md:p-8 lg:col-span-7">
              <p className="text-label mb-3">{featured.category}</p>
              <h3 className="font-display text-2xl tracking-[-0.02em] md:text-[1.75rem]">
                <Link
                  href={`/intelligence/${featured.slug}`}
                  className="hover:text-primary"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-4 max-w-xl text-body">{featured.excerpt}</p>
              <p className="text-meta mt-6">
                {formatDate(featured.publishedAt)} · {featured.readingTime}
              </p>
            </article>

            <ul className="divide-y divide-border border-y border-border lg:col-span-5">
              {latest.map((article) => (
                <li key={article.slug} className="py-5">
                  <p className="text-label mb-2">{article.category}</p>
                  <Link
                    href={`/intelligence/${article.slug}`}
                    className="font-display text-[1.0625rem] tracking-[-0.015em] hover:text-primary"
                  >
                    {article.title}
                  </Link>
                  <p className="text-meta mt-2">
                    {formatDate(article.publishedAt)} · {article.readingTime}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="max-w-xl space-y-3 text-body">
            <p>
              Original Intelligence notes are forthcoming. Sample placeholders
              are kept off public listings until replaced with published work.
            </p>
            <p>
              Meanwhile explore{" "}
              <Link href="/research" className="underline underline-offset-4">
                research
              </Link>{" "}
              and{" "}
              <Link href="/labs" className="underline underline-offset-4">
                Labs
              </Link>
              , or open the{" "}
              <Link
                href="/intelligence"
                className="underline underline-offset-4"
              >
                Intelligence portal
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { Container } from "@/components/ui/container";
import { getResearchArea, researchAreas } from "@/config/research";
import { createMetadata } from "@/lib/seo/metadata";

const aliasPages: Record<
  string,
  { title: string; description: string; body: string }
> = {
  publications: {
    title: "Publications",
    description: "Research notes and editorial publications from Mathnetica.",
    body: "Research notes, technical analyses and publications from Mathnetica appear here and in the Intelligence portal as they are released.",
  },
  areas: {
    title: "Research areas",
    description: "Overview of Mathnetica research directions.",
    body: "Mathnetica research spans post-quantum cryptography, cryptographic agility, AI infrastructure security, software supply-chain integrity, secure autonomous systems and digital sovereignty.",
  },
};

export function generateStaticParams() {
  return [
    ...researchAreas.map((r) => ({ slug: r.slug })),
    { slug: "publications" },
    { slug: "areas" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getResearchArea(slug);
  if (area) {
    return createMetadata({
      title: area.title,
      description: area.summary,
      path: `/research/${area.slug}`,
    });
  }
  const alias = aliasPages[slug];
  if (alias) {
    return createMetadata({
      title: alias.title,
      description: alias.description,
      path: `/research/${slug}`,
    });
  }
  return {};
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getResearchArea(slug);
  const alias = aliasPages[slug];

  if (!area && !alias) notFound();

  const title = area?.title ?? alias!.title;
  const description = area?.description ?? alias!.body;

  return (
    <Container className="py-12 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research" },
          { label: title },
        ]}
      />
      <h1 className="text-display max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)]">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {description}
      </p>
      {slug === "areas" ? (
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {researchAreas.map((item) => (
            <li key={item.slug} className="py-4">
              <Link
                href={`/research/${item.slug}`}
                className="font-display hover:text-primary"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-10 text-sm text-muted">
        Related reading in{" "}
        <Link href="/intelligence" className="underline underline-offset-4">
          Intelligence
        </Link>
        .
      </p>
    </Container>
  );
}

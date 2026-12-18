import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandImage } from "@/components/brand/dither-hero";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { Container } from "@/components/ui/container";
import { FigureMeta } from "@/components/ui/figure-meta";
import { getIndustry, industries } from "@/config/industries";
import { createMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return createMetadata({
    title: industry.title,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <Container className="py-12 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
      />
      <h1 className="text-display max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)]">
        {industry.title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {industry.description}
      </p>

      {slug === "defence-aerospace" ? (
        <figure className="mt-12 border border-border">
          <div className="px-5 py-3 sm:px-6">
            <FigureMeta
              figure="DA-01"
              title="Autonomous field systems"
              meta="Defence & aerospace · Editorial"
            />
          </div>
          <BrandImage
            src="/images/editorial/stealth-drone-mountains.png"
            alt="Stealth drone over misty mountains with technical schematic overlays"
            className="aspect-[2.2/1] border-0"
            sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 70vw, 960px"
          />
        </figure>
      ) : null}

      <p className="mt-10 text-sm text-muted">
        Explore{" "}
        <Link href="/partnerships" className="underline underline-offset-4">
          Strategic Partnerships
        </Link>
        , related{" "}
        <Link href="/capabilities" className="underline underline-offset-4">
          capabilities
        </Link>{" "}
        or{" "}
        <Link href="/contact" className="underline underline-offset-4">
          contact Mathnetica
        </Link>
        .
      </p>
    </Container>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { researchAreas } from "@/config/research";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Research",
  description:
    "Mathnetica research directions in post-quantum cryptography, AI infrastructure security, supply chain integrity and digital sovereignty.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        label="Research"
        title="Understanding what comes next."
        description="Research informs engineering. Mathnetica explores security foundations for complex digital, intelligent and autonomous systems."
      />
      <Container className="py-16">
        <div className="mb-10 flex flex-wrap gap-4 text-sm">
          <Link href="/research/publications" className="hover:text-primary">
            Publications
          </Link>
          <Link href="/research/areas" className="hover:text-primary">
            Research areas
          </Link>
          <Link href="/labs" className="hover:text-primary">
            Mathnetica Labs
          </Link>
          <Link href="/open-source" className="hover:text-primary">
            Open source
          </Link>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {researchAreas.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/research/${area.slug}`}
                className="group grid gap-3 py-7 md:grid-cols-[1fr_1.4fr_auto] md:items-start"
              >
                <span className="font-display text-lg tracking-tight group-hover:text-primary">
                  {area.title}
                </span>
                <span className="text-sm leading-relaxed text-muted">
                  {area.summary}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}

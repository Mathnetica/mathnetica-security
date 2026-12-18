import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { industries } from "@/config/industries";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Industries",
  description:
    "Mathnetica works across critical infrastructure, government, defence, AI and advanced computing — open to contracts, procurement and strategic partnerships.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Where security becomes systemic."
        description="Sectors where availability, sovereignty and trust boundaries carry consequences beyond a single organisation — and where Mathnetica seeks institutional collaboration."
      />
      <Container className="space-y-14 py-16">
        <p className="max-w-3xl text-body">
          Mathnetica is open to engagement with government institutions, defence
          organisations, critical infrastructure operators, universities and
          advanced technology companies. Quantum-era cybersecurity, cryptography
          and European technological sovereignty remain central across every
          domain.{" "}
          <Link
            href="/partnerships"
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            Strategic Partnerships
          </Link>
        </p>
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group bg-background p-7 hover:bg-surface"
            >
              <h2 className="font-display text-xl tracking-tight group-hover:text-primary">
                {industry.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {industry.summary}
              </p>
              <span className="mt-6 inline-flex items-center gap-1 text-xs text-muted group-hover:text-primary">
                Explore <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

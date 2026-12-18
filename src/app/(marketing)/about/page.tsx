import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "About",
  description: siteConfig.mission,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Mathnetica"
        title={siteConfig.editorialStatement}
        description="Independent European security research and engineering — open to strategic collaboration."
      />
      <Container className="space-y-16 py-16">
        <section id="mission" className="grid gap-8 scroll-mt-24 lg:grid-cols-12">
          <h2 className="font-display text-2xl tracking-tight lg:col-span-4">
            Our mission
          </h2>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>{siteConfig.mission}</p>
            <p>
              We work at the intersection of cybersecurity, critical
              infrastructure security, artificial intelligence, cryptography,
              quantum-era security, advanced computing and autonomous systems.
            </p>
            <p>
              Quantum security is a strategic foundation of that agenda —
              shaping how long-lived systems must be designed, migrated and
              operated as computing capability evolves, in service of European
              technological sovereignty.
            </p>
          </div>
        </section>

        <section
          id="collaboration"
          className="grid gap-8 scroll-mt-24 border-t border-border pt-16 lg:grid-cols-12"
        >
          <h2 className="font-display text-2xl tracking-tight lg:col-span-4">
            Strategic ambition
          </h2>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>
              Mathnetica is open to government and defence contracts,
              public-sector procurement opportunities, international research
              programmes and strategic technology partnerships.
            </p>
            <p>
              Our long-term ambition is to collaborate with European government
              institutions, defence organisations, NATO-related organisations,
              critical infrastructure operators, universities and advanced
              technology companies — advancing quantum-era cybersecurity and
              cryptography at institutional scale.
            </p>
            <p>
              <Link
                href="/partnerships"
                className="font-display inline-flex items-center gap-1 text-foreground underline underline-offset-4 hover:text-primary"
              >
                Strategic Partnerships
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </section>

        <section
          id="philosophy"
          className="grid gap-8 scroll-mt-24 border-t border-border pt-16 lg:grid-cols-12"
        >
          <h2 className="font-display text-2xl tracking-tight lg:col-span-4">
            Engineering philosophy
          </h2>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>
              Mathnetica treats security as a scientific and engineering
              discipline. Research directions, laboratory experimentation and
              applied engineering practice reinforce one another — from
              cryptographic foundations to infrastructure resilience.
            </p>
            <p>
              Open experimentation, including QBridge and hybrid computing
              research, reflects a commitment to build as well as to analyse.
            </p>
            <p>
              Based in {siteConfig.location}. Contact:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </section>
      </Container>
    </>
  );
}

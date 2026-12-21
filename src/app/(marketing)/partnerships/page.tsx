import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { partnershipDomains } from "@/config/partnerships";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Strategic Partnerships",
  description:
    "Mathnetica welcomes discussions with government, defence, research and industrial partners on cybersecurity, cryptography and quantum-era security.",
  path: "/partnerships",
});

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        label="Strategic Partnerships"
        title="Built for collaboration at European scale."
        description="Mathnetica welcomes government, defence, research and industrial partners advancing cybersecurity, cryptography and quantum-era technological sovereignty."
      />
      <Container className="space-y-16 py-16">
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl tracking-tight">
              Open to strategic engagement
            </h2>
          </div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>
              Our long-term ambition is to collaborate with European government
              institutions, defence organisations, NATO-related organisations,
              critical infrastructure operators, universities and advanced
              technology companies.
            </p>
            <p>
              We welcome discussions on government and defence programmes,
              public-sector procurement opportunities, international research
              consortia and strategic technology partnerships — grounded in
              quantum-era cybersecurity, cryptography and European technological
              sovereignty. Formal procurement readiness and certifications are
              established per engagement rather than assumed in advance.
            </p>
          </div>
        </section>

        <section className="border-t border-border pt-16">
          <p className="text-label mb-8">Partnership domains</p>
          <ul className="divide-y divide-border border-y border-border">
            {partnershipDomains.map((domain) => (
              <li key={domain.slug} id={domain.slug} className="scroll-mt-28 py-10">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl tracking-tight md:text-2xl">
                      {domain.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                      {domain.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <p className="text-body">{domain.description}</p>
                    <ul className="mt-6 space-y-2">
                      {domain.focus.map((item) => (
                        <li
                          key={item}
                          className="font-mono text-[0.8125rem] tracking-[0.04em] text-muted md:text-[0.75rem]"
                        >
                          — {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 border-t border-border pt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-display text-[clamp(1.75rem,3vw,2.5rem)]">
              Begin a conversation.
            </h2>
            <p className="mt-4 max-w-xl text-body">
              For partnership or procurement discussions, research consortia,
              defence-related programmes or industrial collaboration, contact
              Mathnetica in Amsterdam.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-display inline-flex items-center gap-1 text-[0.9375rem] underline underline-offset-4 hover:text-primary"
            >
              {siteConfig.email}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-4">
              <Link
                href="/contact"
                className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
              >
                Contact page
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </p>
          </div>
        </section>
      </Container>
    </>
  );
}

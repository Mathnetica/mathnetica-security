import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { coreCapabilities } from "@/config/capabilities";

import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Capabilities",
  description:
    "Mathnetica capabilities spanning critical infrastructure security, AI security, cryptography, cloud platforms and autonomous systems.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        label="Capabilities"
        title="Securing the systems that matter."
        description="Engineering-led security across critical infrastructure, intelligent systems, cryptography and advanced computing environments."
      />
      <Container className="py-16">
        <ol className="divide-y divide-border border-y border-border">
          {coreCapabilities.map((capability) => (

            <li key={capability.slug}>
              <Link
                href={`/capabilities/${capability.slug}`}
                className="group grid gap-3 py-8 md:grid-cols-[5rem_1fr_1.4fr_auto] md:items-start"
              >
                <span className="font-mono text-xs tracking-widest text-muted">
                  {capability.number}
                </span>
                <span className="font-display text-xl tracking-tight group-hover:text-primary">
                  {capability.title}
                </span>
                <span className="text-sm leading-relaxed text-muted">
                  {capability.summary}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}

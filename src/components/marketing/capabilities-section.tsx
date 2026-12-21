import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionIndex } from "@/components/ui/figure-meta";
import { coreCapabilities, getCapability } from "@/config/capabilities";

const foundation = getCapability("cryptographic-security")!;
const supporting = coreCapabilities.filter(
  (c) => c.slug !== "cryptographic-security",
);

export function CapabilitiesSection() {
  return (
    <section className="border-b border-border">
      <div className="container-site py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex index="03" label="Capabilities" className="mb-4" />
            <h2 className="text-display max-w-[16ch] text-[clamp(1.85rem,3.2vw,2.75rem)]">
              Foundations before features.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-body">
              Engineering organised around systems that must remain trustworthy
              as computing evolves — with cryptography and quantum readiness at
              the centre.
            </p>
            <Link
              href="/capabilities"
              className="font-display mt-5 inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
            >
              All capabilities
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Strategic quantum foundation — contained mint panel */}
      <div className="container-site pb-10 lg:pb-12">
        <Link
          href={`/capabilities/${foundation.slug}`}
          className="group block bg-section-mint text-section-mint-fg"
        >
          <div className="grid gap-6 p-7 md:grid-cols-12 md:gap-6 md:p-9 lg:p-10">
            <div className="md:col-span-3">
              <p className="text-label text-section-mint-fg/60">
                Foundation · {foundation.number}
              </p>
              <p className="mt-3 font-mono text-[0.8125rem] tracking-[0.08em] text-section-mint-fg/45 uppercase md:text-[0.75rem]">
                Quantum era
              </p>
            </div>
            <div className="md:col-span-8 md:col-start-5">
              <h3 className="text-display text-[clamp(1.5rem,2.5vw,2.25rem)] text-section-mint-fg group-hover:opacity-80">
                {foundation.title}
              </h3>
              <p className="mt-4 max-w-xl text-[1.0625rem] leading-[1.65] text-section-mint-fg/75">
                {foundation.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-1 font-mono text-[0.8125rem] tracking-[0.1em] uppercase text-section-mint-fg md:text-[0.75rem]">
                Open capability
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Supporting capabilities — editorial list, not a services table */}
      <ul>
        {supporting.map((capability) => (
          <li key={capability.slug} className="border-t border-border">
            <Link
              href={`/capabilities/${capability.slug}`}
              className="group grid gap-3 px-5 py-6 transition-colors sm:px-7 md:grid-cols-12 md:items-baseline md:gap-4 lg:px-8 lg:py-7"
            >
              <span className="font-mono text-[0.8125rem] tracking-[0.08em] text-muted md:col-span-1 md:text-[0.75rem]">
                {capability.number}
              </span>
              <span className="font-display text-[1.0625rem] tracking-[-0.02em] group-hover:text-primary md:col-span-4 md:text-lg">
                {capability.title}
              </span>
              <span className="text-base leading-relaxed text-muted md:col-span-6 md:text-[0.9375rem]">
                {capability.summary}
              </span>
              <span className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-primary" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

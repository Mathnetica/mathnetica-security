import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandImage } from "@/components/brand/dither-hero";
import { FigureMeta, SectionIndex } from "@/components/ui/figure-meta";
import { researchAreas } from "@/config/research";

export function ResearchSection() {
  return (
    <section className="border-b border-border">
      <div className="container-site py-12 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionIndex index="04" label="Research" className="mb-4" />
            <h2 className="text-display max-w-[14ch] text-[clamp(1.85rem,3.2vw,2.75rem)]">
              Understanding what comes next.
            </h2>
          </div>
          <p className="text-body lg:col-span-5 lg:col-start-8">
            Research spans post-quantum cryptography, AI infrastructure security,
            supply-chain integrity and digital sovereignty — shaping how we
            engineer trust for complex digital systems.
          </p>
        </div>
      </div>

      <div className="grid border-t border-border lg:grid-cols-12">
        <div className="border-b border-border lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="px-5 py-3 sm:px-7 lg:px-8">
            <FigureMeta
              figure="02"
              title="Sovereign sensing & communications study"
              meta="Research visual"
            />
          </div>
          <BrandImage
            src="/images/editorial/mint-satellite-dish.png"
            alt="Mint satellite dish blueprint with technical targeting overlays"
            className="aspect-[16/10] border-0"
            sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 58vw, 840px"
          />
          <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-7 lg:px-8">
            <div>
              <p className="text-label mb-2">Featured direction</p>
              <h3 className="font-display text-xl tracking-[-0.02em] md:text-2xl">
                Post-quantum cryptography & cryptographic agility
              </h3>
            </div>
            <Link
              href="/research/post-quantum-cryptography"
              className="font-mono inline-flex shrink-0 items-center gap-1 text-[0.8125rem] tracking-[0.1em] uppercase hover:text-primary md:text-[0.75rem]"
            >
              Read brief
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <ul className="divide-y divide-border lg:col-span-5">
          {researchAreas.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/research/${area.slug}`}
                className="group flex items-center justify-between gap-3 px-5 py-5 sm:px-7 lg:px-8"
              >
                <span className="font-display text-[0.9375rem] tracking-[-0.01em] group-hover:text-primary">
                  {area.title}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

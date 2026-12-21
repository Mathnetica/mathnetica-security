import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandImage } from "@/components/brand/dither-hero";
import { Button } from "@/components/ui/button";
import { FigureMeta } from "@/components/ui/figure-meta";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section>
      <div className="container-site grid gap-8 pt-10 pb-8 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pt-12 lg:pb-10">
        <div className="lg:col-span-6">
          <p className="text-label mb-5">{siteConfig.heroLabel}</p>
          <h1 className="text-display-hero max-w-[14ch] text-[clamp(2.75rem,5.5vw,6rem)] text-foreground">
            {siteConfig.headline}
          </h1>
          <p className="mt-5 font-mono text-[0.8125rem] tracking-[0.12em] text-muted uppercase md:text-[0.75rem] md:tracking-[0.14em]">
            {siteConfig.heroLocation}
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5 lg:col-start-8 lg:pb-1">
          <p className="max-w-md text-[1.0625rem] leading-[1.65] text-muted">
            {siteConfig.supportingHeadline}
          </p>
          <div>
            <Button asChild>
              <Link href="/capabilities">
                Explore capabilities
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-y border-border">
        <div className="container-site py-3">
          <FigureMeta
            figure="01"
            title="Terrain intelligence survey"
            meta="AMS · NL · Quantum-era posture"
          />
        </div>
        <BrandImage
          src="/images/hero/terrain-intelligence-map.png"
          alt="Mint terrain intelligence map with technical targeting overlays"
          priority
          className="aspect-[2.4/1] rounded-none border-0"
          sizes="(max-width: 1440px) 100vw, 1440px"
        />
      </div>
    </section>
  );
}

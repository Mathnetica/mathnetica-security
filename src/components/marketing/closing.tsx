import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandImage } from "@/components/brand/dither-hero";
import { Button } from "@/components/ui/button";
import { FigureMeta } from "@/components/ui/figure-meta";

export function Closing() {
  return (
    <section>
      <div className="border-b border-border">
        <div className="container-site py-3">
          <FigureMeta
            figure="03"
            title="Field systems over contested terrain"
            meta="Editorial · Mathnetica"
          />
        </div>
        <BrandImage
          src="/images/editorial/stealth-drone-mountains.png"
          alt="Stealth drone over misty mountains with technical schematic overlays"
          className="aspect-[2.4/1]"
        />
      </div>

      <div className="bg-section-graphite text-section-graphite-fg">
        <div className="container-site grid gap-8 py-14 lg:grid-cols-12 lg:items-end lg:py-16">
          <h2 className="text-display max-w-[14ch] text-[clamp(1.85rem,3.5vw,2.85rem)] text-section-graphite-fg lg:col-span-8">
            Engineering trust in an uncertain world.
          </h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button
              asChild
              variant="outline"
              className="border-section-graphite-fg text-section-graphite-fg hover:bg-section-graphite-fg hover:text-section-graphite"
            >
              <Link href="/contact">
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

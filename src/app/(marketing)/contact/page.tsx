import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Mathnetica about government and defence collaboration, research programmes, procurement and strategic technology partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Get in touch."
        description="Open to government, defence, research and industrial collaboration — from Amsterdam."
      />
      <Container className="space-y-14 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="max-w-md space-y-6 lg:col-span-5">
            <div>
              <p className="text-label mb-2">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-display text-lg tracking-[-0.02em] text-foreground underline underline-offset-4 hover:text-primary"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-label mb-2">Location</p>
              <p className="text-body text-foreground">{siteConfig.location}</p>
            </div>
          </div>

          <div className="space-y-4 text-body lg:col-span-6 lg:col-start-7">
            <p>
              Mathnetica welcomes enquiries from government institutions,
              defence organisations, NATO-related bodies, critical
              infrastructure operators, universities, research consortia and
              advanced technology companies.
            </p>
            <p>
              We are open to procurement discussions, research programme
              participation and strategic technology partnerships centred on
              quantum-era cybersecurity, cryptography and European technological
              sovereignty.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-10">
          <p className="text-label mb-4">Explore</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link
              href="/partnerships"
              className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
            >
              Strategic Partnerships
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/industries"
              className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
            >
              Industries
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
            >
              About Mathnetica
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}

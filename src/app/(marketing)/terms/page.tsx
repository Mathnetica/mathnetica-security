import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Terms",
  description: "Terms of use for Mathnetica.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero label="Legal" title="Terms of use." />
      <Container className="prose-article py-16">
        <p>
          Content on this website is provided for general information about
          Mathnetica’s research and engineering interests. It does not
          constitute professional advice or warranties.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not attempt to disrupt the service or probe beyond authorised
          security research channels.
        </p>
        <h2>Contact</h2>
        <p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
        <p className="text-xs">Last updated: 18 December 2026.</p>
      </Container>
    </>
  );
}

import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Mathnetica.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero label="Legal" title="Privacy policy." />
      <Container className="prose-article py-16">
        <p>
          Mathnetica (“we”) respects your privacy. This policy describes how we
          handle information when you use {siteConfig.url}.
        </p>
        <h2>Information we collect</h2>
        <p>
          When you contact us by email, we process the details you share (such
          as name, organisation, email address and message content) in order to
          respond to your enquiry.
        </p>
        <h2>Analytics</h2>
        <p>
          External analytics are disabled by default. If enabled in a future
          deployment (for example Plausible), only privacy-conscious, aggregated
          metrics will be collected. See the cookie policy for consent details.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy questions:{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <p className="text-xs">Last updated: 18 December 2026.</p>
      </Container>
    </>
  );
}

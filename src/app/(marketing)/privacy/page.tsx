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
          Google Tag Manager may load on this site. Analytics storage stays off
          until you opt in via the cookie banner. With consent, Google may
          collect aggregated usage metrics. See the cookie policy for consent
          details.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy questions:{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <p className="text-xs">Last updated: 21 December 2026.</p>
      </Container>
    </>
  );
}

import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Security",
  description: "How to report security issues related to Mathnetica.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <PageHero label="Security" title="Responsible disclosure." />
      <Container className="prose-article py-16">
        <p>
          Report security issues to{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. See{" "}
          <code>SECURITY.md</code> in the repository and{" "}
          <code>/.well-known/security.txt</code> for machine-readable contact
          details.
        </p>
      </Container>
    </>
  );
}

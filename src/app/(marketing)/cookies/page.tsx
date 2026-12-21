import { PageHero } from "@/components/editorial/page-hero";
import { CookieSettingsButton } from "@/components/privacy/cookie-consent";
import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Cookie Policy",
  description: "Cookie policy for Mathnetica.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <>
      <PageHero label="Legal" title="Cookie policy." />
      <Container className="prose-article py-16">
        <p>
          Mathnetica aims to avoid non-essential tracking. Essential cookies or
          local storage may be used for theme preference, security and storing
          your cookie consent choice.
        </p>
        <h2 id="settings">Cookie settings</h2>
        <p>
          You can manage optional analytics consent at any time. Google Tag
          Manager may load on each page, but analytics cookies and storage stay
          off until you opt in.
        </p>
        <p>
          <CookieSettingsButton className="text-sm text-foreground underline underline-offset-4" />
        </p>
        <p>
          Theme preference is stored locally in your browser via{" "}
          <code>next-themes</code> and is not used for advertising.
        </p>
        <p className="text-xs">
          Last updated: 21 December 2026.
        </p>
      </Container>
    </>
  );
}

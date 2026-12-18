import Link from "next/link";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Security & Trust",
  description:
    "Responsible disclosure, security engineering principles and quantum-era considerations at Mathnetica.",
  path: "/security",
});

const principles = [
  {
    title: "Responsible disclosure",
    body: `Report security issues affecting Mathnetica websites, open-source projects or published tooling to ${siteConfig.email}. Include a clear description, affected URLs or components, and reproduction steps where appropriate. We aim to acknowledge reports promptly and coordinate fixes before public disclosure.`,
  },
  {
    title: "Security engineering principles",
    body: "Prefer least privilege, defence in depth and cryptographic agility. Treat configuration, dependencies and deployment surfaces as first-class security concerns — not afterthoughts.",
  },
  {
    title: "Cryptographic agility",
    body: "Long-lived systems need migration paths. Mathnetica research emphasises algorithm agility, inventory of cryptographic dependencies and staged transition planning rather than one-time algorithm swaps.",
  },
  {
    title: "Quantum-era considerations",
    body: "Post-quantum readiness is a research and engineering priority for systems that must remain confidential over long lifetimes. We do not claim hybrid PQC TLS on this site unless verified with the hosting stack.",
  },
  {
    title: "Open-source project security",
    body: "Lab projects document maturity status (experimental, preview, research). Prefer filing issues in the relevant repository when one exists; otherwise use the disclosure contact above.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        label="Security & Trust"
        title="Engineering trust into the platform itself."
        description="Mathnetica is a cybersecurity research organisation. Our public surface should reflect the same standards we advocate for critical systems."
      />
      <Container className="space-y-14 py-16">
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl tracking-tight">
              Report an issue
            </h2>
          </div>
          <div className="space-y-4 text-body lg:col-span-7">
            <p>
              Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              . Machine-readable contact details live at{" "}
              <Link
                href="/.well-known/security.txt"
                className="underline underline-offset-4"
              >
                /.well-known/security.txt
              </Link>
              . See also <code>SECURITY.md</code> in the repository.
            </p>
            <p className="text-sm text-muted">
              Do not include secrets, credentials or personal data beyond what
              is needed to reproduce the issue.
            </p>
          </div>
        </section>

        <section className="border-t border-border pt-14">
          <p className="text-label mb-8">Principles</p>
          <ul className="divide-y divide-border border-y border-border">
            {principles.map((item) => (
              <li key={item.title} className="grid gap-4 py-8 lg:grid-cols-12">
                <h3 className="font-display text-lg tracking-tight lg:col-span-4">
                  {item.title}
                </h3>
                <p className="text-body lg:col-span-7 lg:col-start-6">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border pt-14">
          <h2 className="font-display text-2xl tracking-tight">
            Public advisories
          </h2>
          <p className="mt-4 max-w-2xl text-body">
            No public security advisories are published at this time. When
            advisories exist, they will be linked from this page and announced
            through Intelligence where appropriate.
          </p>
        </section>
      </Container>
    </>
  );
}

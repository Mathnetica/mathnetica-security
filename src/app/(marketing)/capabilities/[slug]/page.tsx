import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { Container } from "@/components/ui/container";
import { capabilities, getCapability } from "@/config/capabilities";
import { createMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) return {};
  return createMetadata({
    title: capability.title,
    description: capability.summary,
    path: `/capabilities/${capability.slug}`,
  });
}

export default async function CapabilityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) notFound();

  return (
    <Container className="py-12 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Capabilities", href: "/capabilities" },
          { label: capability.title },
        ]}
      />
      <p className="text-label mb-4">{capability.number} / Capability</p>
      <h1 className="text-display max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)]">
        {capability.title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {capability.description}
      </p>
      <div className="mt-12 border-t border-border pt-10">
        <h2 className="font-display text-xl tracking-tight">Focus areas</h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {capability.focus.map((item) => (
            <li key={item} className="py-4 text-sm text-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-10 text-sm text-muted">
        Discuss this capability with Mathnetica —{" "}
        <Link href="/contact" className="text-foreground underline underline-offset-4">
          get in touch
        </Link>
        .
      </p>
    </Container>
  );
}

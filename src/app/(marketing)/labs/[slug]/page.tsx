import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { Container } from "@/components/ui/container";
import { getLabProject, labProjects } from "@/config/labs";
import { createMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return labProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getLabProject(slug);
  if (!project) return {};
  return createMetadata({
    title: project.title,
    description: project.summary,
    path: `/labs/${project.slug}`,
  });
}

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getLabProject(slug);
  if (!project) notFound();

  return (
    <Container className="py-12 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Labs", href: "/labs" },
          { label: project.title },
        ]}
      />
      <p className="text-label mb-4">{project.maturity}</p>
      <h1 className="text-display max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)]">
        {project.title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {project.description}
      </p>
      {project.href ? (
        <p className="mt-8 text-sm">
          <a
            href={project.href}
            className="underline underline-offset-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            View on GitHub
          </a>
        </p>
      ) : null}
      <p className="mt-10 text-sm text-muted">
        See also{" "}
        <Link href="/open-source" className="underline underline-offset-4">
          open source
        </Link>
        .
      </p>
    </Container>
  );
}

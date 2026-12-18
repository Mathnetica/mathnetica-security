import Link from "next/link";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { labProjects } from "@/config/labs";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Mathnetica Labs",
  description:
    "Experimental and preview projects from Mathnetica Labs, including QBridge hybrid quantum orchestration research.",
  path: "/labs",
});

export default function LabsPage() {
  return (
    <>
      <PageHero
        label="Mathnetica Labs"
        title="From research to engineering."
        description="Laboratory projects that translate security research into working systems — from hybrid quantum orchestration to developer tooling."
      />
      <Container className="py-16">
        <div className="grid gap-px bg-border md:grid-cols-3">
          {labProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/labs/${project.slug}`}
              className="bg-background p-7 hover:bg-surface"
            >
              <p className="text-label mb-4">{project.maturity}</p>
              <h2 className="font-display text-xl tracking-tight">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

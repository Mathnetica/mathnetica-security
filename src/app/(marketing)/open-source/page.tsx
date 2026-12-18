import Link from "next/link";
import { PageHero } from "@/components/editorial/page-hero";
import { Container } from "@/components/ui/container";
import { labProjects } from "@/config/labs";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Open Source",
  description:
    "Open-source and experimental projects from Mathnetica Labs.",
  path: "/open-source",
});

export default function OpenSourcePage() {
  return (
    <>
      <PageHero
        label="Open source"
        title="Research that ships as code."
        description="Open experimentation from Mathnetica Labs — hybrid quantum tooling, developer environments and control-layer research."
      />
      <Container className="py-16">
        <ul className="divide-y divide-border border-y border-border">
          {labProjects.map((project) => (
            <li key={project.slug} className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between">
              <div>
                <Link
                  href={`/labs/${project.slug}`}
                  className="font-display text-lg hover:text-primary"
                >
                  {project.title}
                </Link>
                <p className="mt-2 max-w-xl text-sm text-muted">
                  {project.summary}
                </p>
              </div>
              <span className="text-label">{project.maturity}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted">
          GitHub:{" "}
          <a
            href={siteConfig.links.github}
            className="underline underline-offset-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            {siteConfig.links.github}
          </a>
        </p>
      </Container>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionIndex } from "@/components/ui/figure-meta";
import { labProjects } from "@/config/labs";

export function LabsSection() {
  return (
    <section className="border-b border-border">
      <div className="container-site py-12 lg:py-14">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionIndex index="06" label="Labs" className="mb-4" />
            <h2 className="text-display max-w-[14ch] text-[clamp(1.85rem,3.2vw,2.75rem)]">
              From research to engineering.
            </h2>
          </div>
          <Link
            href="/labs"
            className="font-display inline-flex items-center gap-1 text-[0.9375rem] hover:text-primary"
          >
            View Mathnetica Labs
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {labProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/labs/${project.slug}`}
              className="group bg-background p-6 transition-colors hover:bg-surface md:p-7"
            >
              <p className="text-label mb-3">{project.maturity}</p>
              <h3 className="font-display text-xl tracking-[-0.02em] group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted md:text-[0.9375rem]">
                {project.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

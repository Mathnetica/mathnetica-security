import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/container";

export function PageHero({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="pt-12 pb-12 md:pt-16 md:pb-16">
      <Container>
        {label ? <SectionLabel>{label}</SectionLabel> : null}
        <div className="grid gap-6 lg:grid-cols-12">
          <h1 className="text-display text-[clamp(2.1rem,4.8vw,3.75rem)] lg:col-span-7">
            {title}
          </h1>

          {description ? (
            <p className="max-w-md text-base leading-relaxed text-muted md:text-sm lg:col-span-4 lg:col-start-9 lg:self-end">
              {description}
            </p>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container-site", className)}>{children}</div>;
}

export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-12 md:py-16", className)}>
      {children}
    </section>

  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-label mb-4">{children}</p>;
}

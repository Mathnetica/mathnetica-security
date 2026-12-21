import { cn } from "@/lib/utils";

/** Scientific figure annotation — used to bind imagery into the layout language */
export function FigureMeta({
  figure,
  title,
  meta,
  className,
  invert = false,
}: {
  figure: string;
  title: string;
  meta?: string;
  className?: string;
  invert?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2",
        className,
      )}
    >
      <p
        className={cn(
          "font-mono text-[0.8125rem] tracking-[0.08em] uppercase md:text-[0.75rem]",
          invert ? "text-section-graphite-fg/70" : "text-muted",
        )}
      >
        <span className={invert ? "text-section-graphite-fg" : "text-foreground"}>
          Fig. {figure}
        </span>
        <span className="mx-2 opacity-40">/</span>
        {title}
      </p>
      {meta ? (
        <p
          className={cn(
            "font-mono text-[0.8125rem] tracking-[0.06em] md:text-[0.75rem]",
            invert ? "text-section-graphite-fg/55" : "text-muted",
          )}
        >
          {meta}
        </p>
      ) : null}
    </div>
  );
}

export function SectionIndex({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <p className={cn("text-label", className)}>
      <span className="text-foreground">{index}</span>
      <span className="mx-2 opacity-40">·</span>
      {label}
    </p>
  );
}

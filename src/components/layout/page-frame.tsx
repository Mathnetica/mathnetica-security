import { cn } from "@/lib/utils";

/** Full-bleed shell — no boxed document frame, no column grid wallpaper. */
export function PageFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-h-full flex-1 flex-col bg-background", className)}>
      {children}
    </div>
  );
}

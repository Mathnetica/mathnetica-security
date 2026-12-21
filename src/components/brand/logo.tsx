import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-mono text-[0.9375rem] font-medium tracking-[0.14em] text-foreground uppercase lg:text-[0.8125rem] lg:tracking-[0.16em]",
        className,
      )}
      aria-label="Mathnetica home"
    >
      Mathnetica
    </Link>
  );
}

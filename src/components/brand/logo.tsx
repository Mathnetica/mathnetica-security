import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-mono text-[0.8125rem] font-medium tracking-[0.16em] text-foreground uppercase",
        className,
      )}
      aria-label="Mathnetica home"
    >
      Mathnetica
    </Link>
  );
}

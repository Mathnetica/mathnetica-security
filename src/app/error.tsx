"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-24 md:py-32">
      <p className="text-label mb-4">Error</p>
      <h1 className="text-display text-[clamp(2rem,5vw,3.5rem)]">
        Something went wrong.
      </h1>
      <p className="mt-5 max-w-md text-sm text-muted">
        An unexpected error occurred. You can try again or return home.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </Container>
  );
}

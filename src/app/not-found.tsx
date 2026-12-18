import Link from "next/link";
import { PageFrame } from "@/components/layout/page-frame";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <PageFrame>
      <SiteHeader />
      <main className="flex-1">
        <div className="content-shell">
          <Container className="py-20 md:py-28">
            <p className="text-label mb-4">404</p>
            <h1 className="text-display-hero text-[clamp(2.25rem,5vw,4rem)]">
              Page not found.
            </h1>
            <p className="mt-5 max-w-md text-sm text-muted">
              The page you requested does not exist or has moved.
            </p>
            <Button asChild className="mt-8">
              <Link href="/">Return home</Link>
            </Button>
          </Container>
        </div>
      </main>
      <SiteFooter />
    </PageFrame>
  );
}

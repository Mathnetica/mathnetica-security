import { PageFrame } from "@/components/layout/page-frame";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { CookieConsent } from "@/components/privacy/cookie-consent";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageFrame>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="content-shell border-x border-border">{children}</div>
      </main>
      <SiteFooter />
      <CookieConsent />
    </PageFrame>
  );
}

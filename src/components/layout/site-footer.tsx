import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { CookieSettingsButton } from "@/components/privacy/cookie-consent";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-label mb-4">{title}</p>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-header">
      <div className="content-shell px-5 py-12 sm:px-7 md:py-14 lg:px-8 xl:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="text-label mt-3">{siteConfig.descriptor}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.mission}
            </p>
            <p className="mt-6 text-sm text-muted">{siteConfig.location}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 block text-sm text-foreground hover:text-primary"
            >
              {siteConfig.email}
            </a>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            <FooterColumn title="Capabilities" links={[...footerNav.capabilities]} />
            <FooterColumn title="Industries" links={[...footerNav.industries]} />
            <FooterColumn title="Research" links={[...footerNav.research]} />
            <FooterColumn title="Intelligence" links={[...footerNav.intelligence]} />
            <FooterColumn title="About" links={[...footerNav.about]} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Mathnetica. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <a
              href={siteConfig.links.github}
              className="hover:text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
            <a
              href={siteConfig.links.linkedin}
              className="hover:text-foreground"
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/cookies" className="hover:text-foreground">
              Cookie policy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
            <CookieSettingsButton className="text-xs text-muted" />
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SearchDialog } from "@/components/search/search-dialog";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navId = useId();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenSection(null);
        setMobileOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="bg-foreground text-background focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 sr-only focus:not-sr-only"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full border-b border-border bg-header"
      >
        <div className="content-shell flex h-[4.5rem] w-full items-center justify-between gap-6 px-5 sm:px-7 lg:px-8 xl:px-10">
          <Logo />

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary"
            onMouseLeave={() => setOpenSection(null)}
          >
            {primaryNav.map((section) => {
              const isOpen = openSection === section.title;
              return (
                <div
                  key={section.title}
                  className="relative"
                  onMouseEnter={() => setOpenSection(section.title)}
                >
                  <button
                    type="button"
                    className={cn(
                      "font-display flex items-center gap-1 px-3 py-2 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors",

                      isOpen ? "text-primary" : "text-foreground hover:text-primary",
                    )}
                    aria-expanded={isOpen}
                    aria-controls={`${navId}-${section.title}`}
                    onClick={() =>
                      setOpenSection(isOpen ? null : section.title)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setOpenSection(section.title);
                      }
                    }}
                  >
                    {section.title}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={`${navId}-${section.title}`}
                      role="region"
                      aria-label={`${section.title} menu`}
                      className="absolute top-full left-0 z-50 w-[min(36rem,70vw)] border border-border bg-surface shadow-sm"
                    >
                      <div className="grid gap-0 p-5 sm:grid-cols-[1fr_auto]">
                        <ul className="space-y-0">
                          {section.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="group block border-b border-border/70 py-3 last:border-b-0"
                                onClick={() => setOpenSection(null)}
                              >
                                <span className="font-display text-sm tracking-wide group-hover:text-primary">
                                  {item.title}
                                </span>
                                {item.description ? (
                                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                                    {item.description}
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="hidden border-l border-border pl-5 sm:block">
                          <p className="text-label mb-3">Explore</p>
                          <Link
                            href={section.href}
                            className="font-display inline-flex items-center gap-1 text-sm hover:text-primary"
                            onClick={() => setOpenSection(null)}
                          >
                            All {section.title}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-4 w-4" />
            </Button>
            <ThemeToggle />
            <Button asChild variant="outline" size="sm" className="ml-1 hidden sm:inline-flex">
              <Link href="/contact">Contact us</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>


      {mobileOpen ? (
        <div className="fixed inset-0 z-40 bg-background pt-16 lg:hidden">
          <Container className="flex h-[calc(100vh-4rem)] flex-col overflow-y-auto py-6">
            <nav aria-label="Mobile">
              {primaryNav.map((section) => {
                const expanded = mobileExpanded === section.title;
                return (
                  <div key={section.title} className="border-b border-border">
                    <button
                      type="button"
                      className="font-display flex w-full items-center justify-between py-4 text-left text-base"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : section.title)
                      }
                    >
                      {section.title}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          expanded && "rotate-180",
                        )}
                      />
                    </button>
                    {expanded ? (
                      <ul className="space-y-3 pb-4">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="text-sm text-muted hover:text-foreground"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
            </nav>
            <div className="mt-auto pt-8">
              <Button asChild className="w-full">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Contact us
                </Link>
              </Button>
            </div>
          </Container>
        </div>
      ) : null}

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

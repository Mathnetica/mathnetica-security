"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import MiniSearch from "minisearch";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchDoc = {
  id: string;
  title: string;
  description: string;
  href: string;
  type: string;
};

const staticDocs: SearchDoc[] = [
  {
    id: "capabilities",
    title: "Capabilities",
    description: "Security engineering across critical systems",
    href: "/capabilities",
    type: "Page",
  },
  {
    id: "industries",
    title: "Industries",
    description: "Sectors Mathnetica supports",
    href: "/industries",
    type: "Page",
  },
  {
    id: "research",
    title: "Research",
    description: "Research directions and publications",
    href: "/research",
    type: "Page",
  },
  {
    id: "intelligence",
    title: "Intelligence",
    description: "Signals from a changing world",
    href: "/intelligence",
    type: "Page",
  },
  {
    id: "labs",
    title: "Mathnetica Labs",
    description: "Experimental engineering and open source",
    href: "/labs",
    type: "Page",
  },
  {
    id: "about",
    title: "About Mathnetica",
    description: "Mission and engineering philosophy",
    href: "/about",
    type: "Page",
  },
  {
    id: "partnerships",
    title: "Strategic Partnerships",
    description:
      "Government, defence, research, infrastructure and industrial collaboration",
    href: "/partnerships",
    type: "Page",
  },
  {
    id: "contact",
    title: "Contact",
    description:
      "Government, defence, research and partnership enquiries",
    href: "/contact",
    type: "Page",
  },
  {
    id: "critical-infrastructure",
    title: "Critical Infrastructure Security",
    description: "Protecting systems that cannot afford downtime",
    href: "/capabilities/critical-infrastructure-security",
    type: "Capability",
  },
  {
    id: "ai-security",
    title: "AI Security",
    description: "Securing models, pipelines and intelligent systems",
    href: "/capabilities/ai-security",
    type: "Capability",
  },
  {
    id: "post-quantum",
    title: "Post-Quantum Security",
    description: "Preparing systems for quantum-capable adversaries",
    href: "/capabilities/post-quantum-security",
    type: "Capability",
  },
];

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [docs, setDocs] = useState<SearchDoc[]>(staticDocs);

  useEffect(() => {
    if (!open) return;
    fetch("/api/search")
      .then((r) => r.json())
      .then((data: { documents?: SearchDoc[] }) => {
        if (data.documents?.length) {
          setDocs([...staticDocs, ...data.documents]);
        }
      })
      .catch(() => undefined);
  }, [open]);

  const miniSearch = useMemo(() => {
    const ms = new MiniSearch<SearchDoc>({
      fields: ["title", "description", "type"],
      storeFields: ["title", "description", "href", "type"],
      searchOptions: { boost: { title: 2 }, fuzzy: 0.2 },
    });
    ms.addAll(docs);
    return ms;
  }, [docs]);

  const results = useMemo(() => {
    if (!query.trim()) return docs.slice(0, 8);
    return miniSearch.search(query).slice(0, 10) as unknown as SearchDoc[];
  }, [docs, miniSearch, query]);

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  function go(href: string) {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-hero-graphite/40 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-[12vh] left-1/2 z-[70] w-[min(40rem,92vw)] -translate-x-1/2 border border-border bg-surface shadow-lg focus:outline-none">
          <Dialog.Title className="sr-only">Search Mathnetica</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="h-4 w-4 text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((i) => Math.min(i + 1, results.length - 1));
                }
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((i) => Math.max(i - 1, 0));
                }
                if (e.key === "Enter" && results[activeIndex]) {
                  e.preventDefault();
                  go(results[activeIndex].href);
                }
              }}

              placeholder="Search capabilities, research, intelligence…"
              className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted"
              aria-label="Search"
            />
            <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
              ESC
            </kbd>
          </div>
          <ul className="max-h-[50vh] overflow-y-auto py-2" role="listbox">
            {results.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-muted">
                No results for “{query}”
              </li>
            ) : (
              results.map((result, index) => (
                <li key={result.id ?? result.href}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    className={cn(
                      "flex w-full flex-col gap-0.5 px-4 py-3 text-left",
                      index === activeIndex ? "bg-muted-green/25" : "hover:bg-muted-green/15",
                    )}

                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(result.href)}
                  >
                    <span className="font-display text-sm">{result.title}</span>
                    <span className="text-xs text-muted">
                      {result.type} — {result.description}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
          <div className="border-t border-border px-4 py-2 text-right">
            <button
              type="button"
              className="text-xs text-muted hover:text-foreground"
              onClick={() => {
                onOpenChange(false);
                router.push(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
              }}
            >
              Open full search results
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

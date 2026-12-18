"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import MiniSearch from "minisearch";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  dedupeSearchDocuments,
  type SearchDocument,
} from "@/lib/search/types";

/** Lightweight bootstrap until /api/search responds — pages only, no capability dupes */
const bootstrapDocs: SearchDocument[] = [
  {
    id: "page-capabilities",
    title: "Capabilities",
    description: "Security engineering across critical systems",
    href: "/capabilities",
    type: "Page",
  },
  {
    id: "page-research",
    title: "Research",
    description: "Research directions and publications",
    href: "/research",
    type: "Page",
  },
  {
    id: "page-labs",
    title: "Mathnetica Labs",
    description: "Experimental engineering and open source",
    href: "/labs",
    type: "Page",
  },
  {
    id: "page-intelligence",
    title: "Intelligence",
    description: "Signals from a changing world",
    href: "/intelligence",
    type: "Page",
  },
  {
    id: "page-partnerships",
    title: "Strategic Partnerships",
    description:
      "Government, defence, research, infrastructure and industrial collaboration",
    href: "/partnerships",
    type: "Page",
  },
  {
    id: "page-contact",
    title: "Contact",
    description: "Government, defence, research and partnership enquiries",
    href: "/contact",
    type: "Page",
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
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [docs, setDocs] = useState<SearchDocument[]>(bootstrapDocs);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetch("/api/search")
      .then((r) => r.json())
      .then((data: { documents?: SearchDocument[] }) => {
        if (cancelled || !data.documents?.length) return;
        setDocs(dedupeSearchDocuments(data.documents));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  const miniSearch = useMemo(() => {
    const ms = new MiniSearch<SearchDocument>({
      fields: ["title", "description", "type"],
      storeFields: ["title", "description", "href", "type", "id"],
      searchOptions: { boost: { title: 2 }, fuzzy: 0.2 },
      idField: "id",
    });
    ms.addAll(docs);
    return ms;
  }, [docs]);

  const results = useMemo(() => {
    if (!query.trim()) return docs.slice(0, 8);
    const hits = miniSearch.search(query).slice(0, 10);
    return hits.map((hit) => {
      const stored = docs.find((d) => d.id === hit.id);
      return (
        stored ?? {
          id: String(hit.id),
          title: String(hit.title ?? ""),
          description: String(hit.description ?? ""),
          href: String(hit.href ?? "/"),
          type: String(hit.type ?? ""),
        }
      );
    });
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
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-hero-graphite/40" />
        <Dialog.Content
          className="fixed top-[12vh] left-1/2 z-[70] w-[min(40rem,92vw)] -translate-x-1/2 border border-border bg-surface shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const trigger = document.querySelector<HTMLElement>(
              '[aria-label="Search"]',
            );
            trigger?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Search Mathnetica</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search capabilities, research, labs and intelligence. Use arrow keys
            to move between results and Enter to open.
          </Dialog.Description>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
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
              aria-controls={listId}
              aria-autocomplete="list"
              role="combobox"
              aria-expanded={true}
              aria-activedescendant={
                results[activeIndex]
                  ? `${listId}-option-${activeIndex}`
                  : undefined
              }
            />
            <kbd className="hidden border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
              ESC
            </kbd>
          </div>
          <ul
            id={listId}
            className="max-h-[50vh] overflow-y-auto py-2"
            role="listbox"
            aria-label="Search results"
          >
            {results.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-muted">
                No results for “{query}”. Try quantum, cryptography, QBridge or
                defence.
              </li>
            ) : (
              results.map((result, index) => (
                <li key={result.id}>
                  <button
                    type="button"
                    id={`${listId}-option-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    className={cn(
                      "flex min-h-11 w-full flex-col gap-0.5 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                      index === activeIndex
                        ? "bg-muted-green/25"
                        : "hover:bg-muted-green/15",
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
              className="min-h-9 text-xs text-muted hover:text-foreground"
              onClick={() => {
                onOpenChange(false);
                router.push(
                  `/search${query ? `?q=${encodeURIComponent(query)}` : ""}`,
                );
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

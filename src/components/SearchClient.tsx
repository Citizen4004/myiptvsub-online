"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { withBasePath } from "@/lib/site";

interface SearchDoc {
  title: string;
  url: string;
  description: string;
  category: string;
  keyword?: string;
}

export function SearchClient() {
  const [query, setQuery] = useState("");
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("q") ?? "";
    if (initial) setQuery(initial);

    fetch(withBasePath("/search-index.json"))
      .then((res) => (res.ok ? res.json() : []))
      .then((data: SearchDoc[]) => {
        setDocs(Array.isArray(data) ? data : []);
        setLoaded(true);
      })
      .catch(() => {
        setLoaded(true);
      });
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return docs.slice(0, 18);
    const tokens = term.split(/\s+/).filter(Boolean);
    return docs
      .filter((doc) => {
        const haystack = `${doc.title} ${doc.description} ${doc.category} ${doc.keyword ?? ""}`.toLowerCase();
        return tokens.every((tok) => haystack.includes(tok));
      })
      .slice(0, 30);
  }, [docs, query]);

  return (
    <div className="space-y-6">
      <div role="search" className="rounded-2xl border border-[var(--color-edge)] bg-white p-5 shadow-xs">
        <label htmlFor="site-search-input" className="block text-sm font-bold text-[var(--color-fg)]">
          Search guides, players, devices, and IPTV plans
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
            aria-hidden="true"
          />
          <input
            id="site-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: TiviMate, Firestick, 4K sports, US channels, Apple TV, legal, trial..."
            className="w-full rounded-xl border border-[var(--color-edge)] bg-[var(--color-canvas)] py-3 pr-4 pl-11 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-blue)] focus:bg-white focus:outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-[var(--color-muted)]">
          {loaded
            ? `Showing ${results.length} matching ${results.length === 1 ? "resource" : "resources"} across ${docs.length} pages.`
            : "Loading site index..."}
        </p>
      </div>

      {loaded && results.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-edge)] bg-white p-8 text-center">
          <h2 className="font-display text-lg font-extrabold text-[var(--color-fg)]">
            No matching pages found
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Try a broader keyword such as &ldquo;Firestick&rdquo;, &ldquo;TiviMate&rdquo;, &ldquo;pricing&rdquo;, or browse our{" "}
            <Link href="/blog" className="font-semibold text-[var(--color-blue)] hover:underline">
              100 IPTV knowledge guides
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((doc) => (
            <Link
              key={doc.url}
              href={doc.url}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-edge)] bg-white p-5 transition-colors hover:border-[var(--color-blue)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[var(--color-canvas)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--color-blue-ink)]">
                  {doc.category}
                </span>
                <h2 className="mt-2 font-display text-base font-extrabold text-[var(--color-fg)]">
                  {doc.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                  {doc.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-[var(--color-blue)]">
                Open guide &rarr;
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

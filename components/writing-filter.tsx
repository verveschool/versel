"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface EssayData {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  author: string;
  tags?: string[];
  readingTime: string;
}

interface WritingFilterProps {
  essays: EssayData[];
}

export function WritingFilter({ essays }: WritingFilterProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  useEffect(() => {
    const restore = () => {
      const p = new URLSearchParams(location.search);
      setQuery(p.get("q") || "");
      setCategory(p.get("category") || "");
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  function filter(q: string, c: string) {
    setQuery(q);
    setCategory(c);
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (c) p.set("category", c);
    history.replaceState(null, "", p.size ? "/essays?" + p : "/essays");
  }
  const categories = useMemo(
    () => [...new Set(essays.map((essay) => essay.category))].sort(),
    [essays],
  );

  const filteredEssays = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return essays.filter((essay) => {
      return (
        (!category || essay.category === category) &&
        (essay.title.toLowerCase().includes(normalizedQuery) ||
          essay.description.toLowerCase().includes(normalizedQuery) ||
          essay.category.toLowerCase().includes(normalizedQuery) ||
          essay.author.toLowerCase().includes(normalizedQuery) ||
          (Array.isArray(essay.tags) &&
            essay.tags.some((t) =>
              String(t).toLowerCase().includes(normalizedQuery),
            )))
      );
    });
  }, [essays, query, category]);

  return (
    <section className="archive">
      <div className="archive-tools">
        <label htmlFor="essay-search" className="sr-only">
          Search essays
        </label>

        <div className="essay-search-controls">
          <input
            id="essay-search"
            type="search"
            value={query}
            onChange={(event) => filter(event.target.value, category)}
            placeholder="Search topics or titles"
            className="public-control w-full rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground"
          />

          <label className="sr-only" htmlFor="essay-category">
            Filter by category
          </label>
          <select
            id="essay-category"
            value={category}
            onChange={(event) => filter(query, event.target.value)}
            className="public-control px-4 py-3 text-sm text-foreground"
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <p
          role="status"
          aria-live="polite"
          className={category || query ? "results" : "sr-only"}
        >
          {filteredEssays.length} of {essays.length} essays{" "}
          {(category || query) && filteredEssays.length > 0 && (
            <button
              className="ml-4 text-primary cursor-pointer"
              onClick={() => {
                filter("", "");
                document.getElementById("essay-search")?.focus();
              }}
            >
              Clear filters
            </button>
          )}
        </p>
      </div>

      {filteredEssays.length > 0 ? (
        <div className="stories">
          {filteredEssays.map((piece, index) => (
            <Link key={piece.slug} href={`/essays/${piece.slug}`}
              className={!category && !query && index === 0 ? "lead-story" : ""}>
              <span>{piece.category} · {piece.readingTime}</span>
              <h2>{piece.title}</h2>
              <p>{piece.description}</p>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12h16m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card px-6 py-12 text-center">
          <p className="text-muted-foreground">
            No essays match these filters.
          </p>
          <button
            className="upgrade-text-link mt-2"
            type="button"
            onClick={() => {
              filter("", "");
              document.getElementById("essay-search")?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

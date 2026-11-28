"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  BookOpen,
  FileText,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  List,
} from "lucide-react";

/* ── TYPES ─────────────────────────────────────────────── */

type Article = {
  title: string;
  slug: string;
  description: string;
};

type Section = {
  title: string;
  items: Article[];
};

/* ── SHARED STYLES ─────────────────────────────────────── */

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2458a6]";

/* ── BLOG FEED ──────────────────────────────────────────── */

export default function BlogFeed({ sections }: { sections: Section[] }) {
  const [search, setSearch] = useState("");

  const query = search.toLowerCase().trim();

  const filteredSections = sections
    .map((section, index) => ({
      ...section,
      id: `article-section-${index + 1}`,
      items: section.items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          section.title.toLowerCase().includes(query),
      ),
    }))
    .filter((section) => section.items.length > 0);

  const totalArticles = sections.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  const totalResults = filteredSections.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  /* ── CONTENTS NAVIGATION ─────────────────────────────── */

  return (
    <div className="min-h-screen bg-white text-[#202122] antialiased selection:bg-[#dbe8fb] selection:text-[#202122]">
      <div className="mx-auto grid w-full min-w-0 max-w-[1040px] grid-cols-1 items-start gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[180px_minmax(0,760px)] lg:px-6 lg:py-16">
        {/* ── DESKTOP CONTENTS SIDEBAR ───────────────── */}

        <aside className="sticky top-24 hidden min-w-0 lg:block"></aside>

        {/* ── MAIN ARTICLE COLUMN ───────────────────── */}

        <main
          id="journal-top"
          className="mx-auto w-full min-w-0 max-w-[760px] scroll-mt-24"
        >
          {/* ── JOURNAL HEADER ──────────────────────── */}

          <header>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className={`inline-flex min-h-10 items-center gap-2 rounded-sm text-sm text-[#2458a6] hover:underline ${focus}`}
              >
                <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
                Back to portfolio
              </Link>

              <span className="flex items-center gap-2 text-sm text-[#54595d]">
                <BookOpen size={16} strokeWidth={1.8} aria-hidden="true" />
                {totalArticles} {totalArticles === 1 ? "article" : "articles"}
              </span>
            </div>

            <div className="border-b border-[#a2a9b1] pb-3">
              <h1 className="break-words font-serif text-[clamp(2.25rem,6vw,3.25rem)] font-normal leading-tight tracking-[-0.035em] text-[#202122]">
                My writings
              </h1>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#54595d]">
              A personal journal of engineering, software and technology.
            </p>

            <p className="mt-6 max-w-[72ch] text-base leading-[1.85] text-[#202122] sm:text-[17px]">
              Read my latest project descriptions, technical notes, and updates.
              A collection of things I build, learn, and explore.
            </p>
          </header>

          {/* ── SEARCH ──────────────────────────────── */}

          <div className="mt-8">
            <label
              htmlFor="article-search"
              className="mb-2 block text-sm font-semibold text-[#202122]"
            >
              Search the journal
            </label>

            <div
              role="search"
              className="flex min-w-0 items-center gap-3 rounded-sm border border-[#a2a9b1] bg-white px-3 transition-colors focus-within:border-[#2458a6] focus-within:outline-1 focus-within:outline-[#2458a6] sm:px-4"
            >
              <Search
                size={20}
                strokeWidth={1.7}
                className="shrink-0 text-[#54595d]"
                aria-hidden="true"
              />

              <input
                id="article-search"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search articles, topics and keywords..."
                autoComplete="off"
                className="min-h-12 w-full min-w-0 flex-1 bg-transparent py-3 text-base text-[#202122] outline-none placeholder:text-[#72777d]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-sm text-[#54595d] transition-colors hover:bg-[#eaecf0] hover:text-[#202122] ${focus}`}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="mt-3 text-sm leading-relaxed text-[#54595d]"
            >
              {query
                ? `${totalResults} ${
                    totalResults === 1 ? "result" : "results"
                  } found`
                : `Browse ${totalArticles} ${
                    totalArticles === 1 ? "article" : "articles"
                  } in ${sections.length} ${
                    sections.length === 1 ? "category" : "categories"
                  }.`}
            </div>
          </div>

          {/* ── MOBILE CONTENTS ──────────────────────── */}

          {filteredSections.length > 0 && (
            <details className="group mt-6 border-y border-[#c8ccd1] lg:hidden">
              <summary
                className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <span className="flex items-center gap-2">
                  <List size={18} strokeWidth={1.8} aria-hidden="true" />
                  Contents
                </span>

                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#54595d] motion-safe:transition-transform group-open:rotate-180"
                />
              </summary>
            </details>
          )}

          {/* ── ARTICLE SECTIONS ─────────────────────── */}

          {filteredSections.length > 0 ? (
            <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-16">
              {filteredSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="min-w-0 scroll-mt-24"
                >
                  {/* Section heading */}

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-[#a2a9b1] pb-3">
                    <h2
                      id={`${section.id}-heading`}
                      className="min-w-0 break-words font-serif text-[26px] font-normal leading-tight tracking-tight text-[#202122] sm:text-[30px]"
                    >
                      {section.title}
                    </h2>

                    <span className="text-sm tabular-nums text-[#54595d]">
                      {section.items.length}{" "}
                      {section.items.length === 1 ? "article" : "articles"}
                    </span>
                  </div>

                  {/* Vertical article index */}

                  <ul className="divide-y divide-[#eaecf0]">
                    {section.items.map((item) => (
                      <li key={item.slug} className="min-w-0">
                        <article>
                          <Link
                            href={`/blogs/${item.slug}`}
                            className={`group block min-w-0 rounded-sm py-6 sm:py-7 ${focus}`}
                          >
                            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                              <FileText
                                size={21}
                                strokeWidth={1.6}
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-[#72777d]"
                              />

                              <div className="min-w-0 flex-1">
                                {/* Article title */}

                                <h3 className="break-words text-lg font-semibold leading-[1.45] text-[#2458a6] decoration-1 underline-offset-4 group-hover:underline sm:text-xl">
                                  {item.title}
                                </h3>

                                {/* Article description */}

                                <p className="mt-2.5 break-words text-[15px] leading-[1.85] text-[#34373b] sm:text-base">
                                  {item.description}
                                </p>

                                {/* Read article */}

                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#2458a6]">
                                  Read article
                                  <ArrowRight
                                    size={16}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                    className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                  />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </article>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            /* ── EMPTY STATE ──────────────────────── */

            <div className="mt-10 border-t border-[#c8ccd1] py-14 text-center sm:py-20">
              <Search
                size={36}
                strokeWidth={1.4}
                className="mx-auto text-[#72777d]"
                aria-hidden="true"
              />

              <h2 className="mt-5 font-serif text-2xl font-normal text-[#202122] sm:text-3xl">
                {query ? "No matching articles" : "No articles yet"}
              </h2>

              <p className="mx-auto mt-3 max-w-md break-words text-base leading-[1.8] text-[#54595d] [overflow-wrap:anywhere]">
                {query
                  ? `Nothing matched "${search}". Try searching with a different keyword.`
                  : "New articles and technical notes will appear here."}
              </p>

              {query && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className={`mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#a2a9b1] bg-[#f8f9fa] px-5 py-2.5 text-sm font-semibold text-[#202122] transition-colors hover:bg-[#eaecf0] ${focus}`}
                >
                  <X size={16} aria-hidden="true" />
                  Clear search
                </button>
              )}
            </div>
          )}

          {/* ── FOOTER ──────────────────────────────── */}

          <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#c8ccd1] pt-5 text-sm leading-relaxed text-[#54595d] sm:mt-16">
            <span>A personal collection of technical writings.</span>

            <a
              href="#journal-top"
              className={`rounded-sm text-[#2458a6] hover:underline ${focus}`}
            >
              Back to top ↑
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}

"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  BookOpen,
  FileText,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ChevronDown,
  List,
} from "lucide-react";
import WritingLogo from "./WritingLogo";

type Article = {
  title: string;
  slug: string;
  description: string;
};

type Section = {
  title: string;
  items: Article[];
};

type IndexedSection = Section & { id: string };

/* Shared Tailwind classes — no custom CSS variables. */
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100";

const surface =
  "min-w-0 rounded-[28px] border border-white/10 bg-neutral-900/40 backdrop-blur-xs shadow-[0_10px_40px_rgba(0,0,0,0.6),0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.08),inset_0_-4px_12px_rgba(0,0,0,0.3)] sm:rounded-[40px] lg:rounded-[48px]";

const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-center text-sm font-semibold leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;

const darkButton =
  "border-white/15 bg-white/5 text-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.5),0_2px_4px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.12),inset_0_-3px_6px_rgba(0,0,0,0.35)] hover:border-white/30 hover:bg-white/10";

const lightButton =
  "border-white/30 bg-stone-100 text-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-3px_6px_rgba(0,0,0,0.12)] hover:bg-white";

const iconSurface =
  "grid shrink-0 place-items-center rounded-full border border-orange-300/25 bg-orange-400/10 text-orange-300 shadow-[0_4px_12px_rgba(0,0,0,0.35),inset_0_1px_2px_rgba(255,255,255,0.12),inset_0_-3px_6px_rgba(0,0,0,0.25)]";

function Contents({ sections }: { sections: IndexedSection[] }) {
  return (
    <ul className="flex min-w-0 flex-col gap-2">
      {sections.map((section) => (
        <li key={section.id} className="min-w-0">
          <a
            href={`#${section.id}`}
            className={`${buttonBase} ${darkButton} w-full justify-between text-left font-medium`}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {section.title}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-neutral-300">
              {section.items.length}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ArticleCard({ item }: { item: Article }) {
  return (
    <article className="min-w-0">
      <Link
        href={`/blogs/${item.slug}`}
        className={`group block min-w-0 rounded-[24px] border border-white/10 bg-neutral-900/55 p-4 shadow-[0_6px_24px_rgba(0,0,0,0.45),inset_0_1px_2px_rgba(255,255,255,0.08),inset_0_-3px_8px_rgba(0,0,0,0.25)] transition-colors duration-150 hover:border-white/25 hover:bg-neutral-800/70 motion-reduce:transition-none sm:rounded-[32px] sm:p-6 ${focus}`}
      >
        <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 sm:gap-x-4">
          <span className={`${iconSurface} size-10 sm:size-12`}>
            <FileText
              aria-hidden="true"
              className="size-5 sm:size-6"
              strokeWidth={1.7}
            />
          </span>
          <div className="min-w-0 self-center">
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-50 [overflow-wrap:anywhere] sm:text-xl">
              {item.title}
            </h3>
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
            <p className="text-sm leading-relaxed text-neutral-200 [overflow-wrap:anywhere] sm:text-base sm:leading-7">
              {item.description}
            </p>
            {/* A visual pill, not a nested interactive button. */}
            <span
              className={`${buttonBase} ${darkButton} mt-4 group-hover:border-white/30 group-hover:bg-white/10`}
            >
              Read article
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={1.8}
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function BlogFeed({ sections }: { sections: Section[] }) {
  const [search, setSearch] = useState("");
  const searchId = useId();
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

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark selection:bg-stone-100 selection:text-neutral-900">
      {/* Same fixed matte background layer as the portfolio homepage. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-black bg-[url('/background.png')] bg-cover bg-center bg-no-repeat after:absolute after:inset-0 after:bg-black/25"
      />

      <main
        id="journal-top"
        className="mx-auto w-full min-w-0 max-w-6xl scroll-mt-28 px-3 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8 lg:pt-14 xl:px-12"
      >
        {/* Journal header */}
        <header className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <Link href="/" className={`${buttonBase} ${darkButton}`}>
              <ArrowLeft
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={1.8}
              />
              Back to portfolio
            </Link>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-neutral-200">
              <BookOpen
                aria-hidden="true"
                className="size-4 shrink-0 text-orange-300"
                strokeWidth={1.8}
              />
              {totalArticles} {totalArticles === 1 ? "article" : "articles"}
            </span>
          </div>

          <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-16">
            {/* Writing logo */}
            <div className="flex shrink-0 items-center justify-center">
              <WritingLogo className="size-28 sm:size-36 lg:size-44" />
            </div>

            {/* Main heading */}
            <h1 className="mt-5 max-w-full text-[clamp(2.75rem,8vw,5rem)] header-font font-semibold leading-[1.05] tracking-tighter text-[#ff9100] [overflow-wrap:anywhere]">
              My writings<span className="text-neutral-400">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-pretty text-lg font-medium leading-relaxed tracking-tight text-stone-100 sm:text-xl lg:text-2xl">
              A personal journal of engineering, software and technology.
            </p>

            {/* Description */}
            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-neutral-300 sm:text-base sm:leading-8">
              Read my latest project descriptions, technical notes, and updates.
              A collection of things I build, learn, and explore.
            </p>

            {/* Subtle separator */}
            <div
              aria-hidden="true"
              className="mt-8 h-px w-24 bg-white/15 sm:mt-10 sm:w-32"
            />
          </div>
        </header>

        {/* Search */}
        <div className={`${surface} p-4 sm:p-6 lg:px-8 lg:py-6`}>
          <label
            htmlFor={searchId}
            className="mb-3 block text-sm font-semibold text-stone-100"
          >
            Search the journal
          </label>
          <div
            role="search"
            className="flex min-w-0 items-center gap-2 rounded-full border border-white/15 bg-neutral-950/80 px-3 shadow-[0_4px_18px_rgba(0,0,0,0.4),inset_0_2px_8px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.08)] transition-colors duration-150 focus-within:border-white/50 focus-within:ring-2 focus-within:ring-white/15 motion-reduce:transition-none sm:gap-3 sm:px-4"
          >
            <Search
              aria-hidden="true"
              className="size-5 shrink-0 text-neutral-300"
              strokeWidth={1.7}
            />
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles, topics and keywords..."
              autoComplete="off"
              className="min-h-14 w-full min-w-0 flex-1 bg-transparent py-3 text-base text-neutral-100 outline-none placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className={`grid size-11 shrink-0 place-items-center rounded-full border ${darkButton} ${focus}`}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-3 text-sm leading-relaxed text-neutral-300"
          >
            {query
              ? `${totalResults} ${totalResults === 1 ? "result" : "results"} found`
              : `Browse ${totalArticles} ${totalArticles === 1 ? "article" : "articles"} in ${sections.length} ${sections.length === 1 ? "category" : "categories"}.`}
          </p>
        </div>

        {filteredSections.length > 0 ? (
          <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-6 sm:mt-10 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-8">
            {/* Working contents navigation on small screens. */}
            <details className="group min-w-0 rounded-[28px] border border-white/10 bg-neutral-900/55 p-2 shadow-[0_6px_24px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.08)] lg:hidden">
              <summary
                className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-full px-3 text-sm font-semibold text-neutral-100 [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <List
                    aria-hidden="true"
                    className="size-5 shrink-0 text-orange-300"
                  />
                  Contents
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-neutral-300 group-open:rotate-180"
                />
              </summary>
              <nav aria-label="Journal contents" className="p-2 pt-1">
                <Contents sections={filteredSections} />
              </nav>
            </details>

            {/* Desktop contents sidebar */}
            <aside className="sticky top-28 hidden max-h-[calc(100dvh-8rem)] min-w-0 overflow-y-auto rounded-[28px] border border-white/10 bg-neutral-900/55 p-3 shadow-[0_6px_24px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.08)] lg:block">
              <nav aria-label="Journal contents">
                <h2 className="mb-3 flex items-center gap-2 px-2 pt-2 text-sm font-semibold text-stone-100">
                  <List
                    aria-hidden="true"
                    className="size-5 shrink-0 text-orange-300"
                  />
                  Contents
                </h2>
                <Contents sections={filteredSections} />
              </nav>
            </aside>

            {/* Vertical article index — no fixed heights or clipped descriptions. */}
            <div className="min-w-0 space-y-10 sm:space-y-14">
              {filteredSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="min-w-0 scroll-mt-28"
                >
                  <div className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 pb-3 sm:mb-5">
                    <h2
                      id={`${section.id}-heading`}
                      className="min-w-0 text-2xl font-semibold leading-tight tracking-tight text-stone-50 [overflow-wrap:anywhere] sm:text-3xl"
                    >
                      {section.title}
                    </h2>
                    <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium tabular-nums text-neutral-300 sm:text-sm">
                      {section.items.length}{" "}
                      {section.items.length === 1 ? "article" : "articles"}
                    </span>
                  </div>
                  <ul className="grid min-w-0 gap-3 sm:gap-4">
                    {section.items.map((item) => (
                      <li key={item.slug} className="min-w-0">
                        <ArticleCard item={item} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`${surface} mt-8 px-4 py-12 text-center sm:px-8 sm:py-16`}
          >
            <span className={`${iconSurface} mx-auto size-16`}>
              <Search aria-hidden="true" className="size-8" strokeWidth={1.5} />
            </span>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-stone-50 sm:text-3xl">
              {query ? "No matching articles" : "No articles yet"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-neutral-300 [overflow-wrap:anywhere]">
              {query
                ? `Nothing matched "${search}". Try searching with a different keyword.`
                : "New articles and technical notes will appear here."}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className={`${buttonBase} ${lightButton} mt-6`}
              >
                <X aria-hidden="true" className="size-4 shrink-0" />
                Clear search
              </button>
            )}
          </div>
        )}

        <footer className="mt-12 flex min-w-0 flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm leading-relaxed text-neutral-300 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center">
          <span>A personal collection of technical writings.</span>
          <a href="#journal-top" className={`${buttonBase} ${darkButton}`}>
            <ArrowUp aria-hidden="true" className="size-4 shrink-0" />
            Back to top
          </a>
        </footer>
      </main>
    </div>
  );
}

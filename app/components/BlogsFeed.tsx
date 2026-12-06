"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff]";

const surface = "min-w-0 rounded-lg border border-[#272727] bg-[#101010]";

const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-center text-sm font-medium leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;

const darkButton =
  "border-transparent bg-transparent text-[#b1d5ff] hover:bg-[#1c1c1c] hover:text-white active:bg-[#202020]";

const lightButton =
  "border-[#294d77] bg-[#164777] text-white hover:bg-[#205b92] active:bg-[#123b65]";

const iconSurface =
  "grid shrink-0 place-items-center rounded-md bg-[#172235] text-[#b1d5ff]";

function Contents({ sections }: { sections: IndexedSection[] }) {
  return (
    <ul className="flex min-w-0 flex-col gap-1">
      {sections.map((section) => (
        <li key={section.id} className="min-w-0">
          <a
            href={`#${section.id}`}
            className={`${buttonBase} ${darkButton} group w-full justify-between text-left font-medium`}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {section.title}
            </span>
            <span className="flex shrink-0 items-center gap-2 text-xs tabular-nums text-neutral-300">
              {section.items.length}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 text-[#b1d5ff] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ArticleCard({ item }: { item: Article }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="min-w-0"
      initial={reducedMotion ? false : { opacity: 0.92, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
    >
      <Link
        href={`/blogs/${item.slug}`}
        className={`group block min-w-0 rounded-lg border border-[#272727] bg-[#101010] p-3.5 transition-colors duration-200 hover:border-[#414141] hover:bg-[#151515] motion-reduce:transition-none sm:p-5 lg:p-6 ${focus}`}
      >
        <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 sm:gap-x-4">
          <span className={`${iconSurface} size-9 sm:size-10`}>
            <FileText aria-hidden="true" className="size-5" strokeWidth={1.7} />
          </span>
          <div className="min-w-0 self-center">
            <h3 className="text-lg font-semibold leading-snug tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-xl">
              {item.title}
            </h3>
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
            <p className="text-base leading-7 text-neutral-200 [overflow-wrap:anywhere]">
              {item.description}
            </p>
            {/* A visual link label, not a nested interactive button. */}
            <span
              className={`inline-flex min-h-11 max-w-full items-center gap-2 text-sm font-medium text-[#b1d5ff] mt-2 group-hover:text-white`}
            >
              Read article
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogFeed({ sections }: { sections: Section[] }) {
  const [search, setSearch] = useState("");
  const searchId = useId();
  const reducedMotion = useReducedMotion();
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
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark  selection:bg-[#355b89] selection:text-white">
      <main
        id="journal-top"
        className="mx-auto w-full min-w-0 max-w-6xl scroll-mt-24 px-3 pb-10 pt-5 min-[400px]:px-4 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8 lg:pt-10"
      >
        {/* Journal header */}
        <motion.header
          className="min-w-0"
          initial={reducedMotion ? false : { opacity: 0.9, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
        >
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <Link href="/" className={`${buttonBase} ${darkButton}`}>
              <ArrowLeft
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={1.8}
              />
              Back to portfolio
            </Link>
            <span className="inline-flex max-w-full items-center gap-2 rounded-md bg-[#101010] px-3 py-2 text-sm font-medium text-neutral-200 [overflow-wrap:anywhere]">
              <BookOpen
                aria-hidden="true"
                className="size-4 shrink-0 text-[#b1d5ff]"
                strokeWidth={1.8}
              />
              {totalArticles} {totalArticles === 1 ? "article" : "articles"}
            </span>
          </div>

          <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center px-1 pb-8 pt-7 text-center sm:px-6 sm:pb-12 sm:pt-10 lg:pb-14 lg:pt-12">
            {/* Writing logo */}
            <div className="flex shrink-0 items-center justify-center">
              <WritingLogo className="size-24 sm:size-32 lg:size-40" />
            </div>

            {/* Main heading */}
            <h1 className="mt-4 max-w-full text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.1] tracking-tight text-neutral-50 [overflow-wrap:anywhere]">
              My writings<span className="text-[#b1d5ff]">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-pretty text-lg font-medium leading-relaxed tracking-tight text-neutral-100 sm:text-xl lg:text-2xl">
              A personal journal of engineering, software and technology.
            </p>

            {/* Description */}
            <p className="mt-4 max-w-lg text-pretty text-base leading-7 text-neutral-200">
              Read my latest project descriptions, technical notes, and updates.
              A collection of things I build, learn, and explore.
            </p>

            {/* Subtle separator */}
            <div
              aria-hidden="true"
              className="mt-8 h-px w-24 bg-white/15 sm:mt-10 sm:w-32"
            />
          </div>
        </motion.header>

        {/* Search */}
        <div className={`${surface} p-3.5 sm:p-5 lg:p-6`}>
          <label
            htmlFor={searchId}
            className="mb-3 block text-sm font-semibold text-neutral-100"
          >
            Search the journal
          </label>
          <div
            role="search"
            className="flex min-w-0 items-center gap-2 rounded-md border border-[#414141] bg-[#080808] px-3 transition-colors duration-150 focus-within:border-[#b1d5ff] focus-within:ring-1 focus-within:ring-[#b1d5ff] motion-reduce:transition-none sm:gap-3 sm:px-4"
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
              className="min-h-12 w-full min-w-0 flex-1 bg-transparent py-3 text-base text-neutral-100 outline-none placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className={`grid size-11 shrink-0 place-items-center rounded-md border ${darkButton} ${focus}`}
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
          <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-6 sm:mt-8 lg:grid-cols-[minmax(0,224px)_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,248px)_minmax(0,1fr)] xl:gap-8">
            {/* Working contents navigation on small screens. */}
            <details className="group min-w-0 rounded-lg border border-[#272727] bg-[#101010] p-2 lg:hidden">
              <summary
                className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-md px-3 text-sm font-semibold text-neutral-100 [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <List
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#b1d5ff]"
                  />
                  Contents
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-neutral-300 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
                />
              </summary>
              <nav aria-label="Journal contents" className="p-2 pt-1">
                <Contents sections={filteredSections} />
              </nav>
            </details>

            {/* Desktop contents sidebar */}
            <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] min-w-0 overflow-y-auto rounded-lg border border-[#272727] bg-[#101010] p-3 lg:block">
              <nav aria-label="Journal contents">
                <h2 className="mb-3 flex items-center gap-2 px-2 pt-2 text-sm font-semibold text-neutral-100">
                  <List
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#b1d5ff]"
                  />
                  Contents
                </h2>
                <Contents sections={filteredSections} />
              </nav>
            </aside>

            {/* Vertical article index — no fixed heights or clipped descriptions. */}
            <div className="min-w-0 space-y-8 sm:space-y-10">
              {filteredSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="min-w-0 scroll-mt-24"
                >
                  <div className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 pb-3 sm:mb-5">
                    <h2
                      id={`${section.id}-heading`}
                      className="min-w-0 text-xl font-semibold leading-tight tracking-tight text-neutral-50 [overflow-wrap:anywhere] sm:text-2xl"
                    >
                      {section.title}
                    </h2>
                    <span className="rounded-md bg-[#151515] px-3 py-1.5 text-xs font-medium tabular-nums text-neutral-300 sm:text-sm">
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
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-neutral-50 sm:text-3xl">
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

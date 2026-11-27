"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  BookOpen,
  FileText,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

type Article = {
  title: string;
  slug: string;
  description: string;
};

type Section = {
  title: string;
  items: Article[];
};

export default function BlogFeed({ sections }: { sections: Section[] }) {
  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();

  const filteredSections = sections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query),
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
    <div className="min-h-screen bg-[#090909] text-zinc-100 antialiased selection:bg-zinc-300 selection:text-black">
      {/* Header gradient */}
      <div className="bg-linear-to-b from-blue-800  via-red-800 via-green-800  to-[#090909]">
        <header className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-white ">
              <BookOpen className="fill-white" size={18} strokeWidth={1.7} />

              <span className="text-xs font-medium text-white font-medium uppercase tracking-widest">
                The Journal
              </span>
            </div>

            <span className="text-sm font-medium text-white">
              {totalArticles} {totalArticles === 1 ? "article" : "articles"}
            </span>
          </div>

          <h1 className="text-5xl font-semibold tracking-tighter text-zinc-50 sm:text-6xl lg:text-7xl">
            <Link
              href="/"
              className="rounded-lg transition-colors hover:text-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
            >
              My writings.
            </Link>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white  sm:text-lg">
            Read my latest project descriptions, technical notes, and updates. A
            collection of things I build, learn, and explore.
          </p>

          {/* Search */}
          <div
            role="search"
            className="mt-9 flex w-full max-w-xl items-center gap-3 rounded-full bg-white px-5 transition-colors focus-within:bg-gray-200"
          >
            <Search
              size={20}
              strokeWidth={1.7}
              className="shrink-0 text-black"
              aria-hidden="true"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="min-w-0 flex-1 bg-transparent py-4 text-base text-zinc-900 outline-none placeholder:text-zinc-700"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-900 transition-colors hover:bg-zinc-200 hover:text-black focus-visible:outline-2 focus-visible:outline-zinc-400"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </header>
      </div>

      {/* Articles section */}
      <main className="mx-auto max-w-7xl px-5 pb-12 pt-4 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        {/* Search results */}
        <div role="status" aria-live="polite">
          {query && (
            <p className="mb-8 text-sm text-zinc-400">
              {totalResults} {totalResults === 1 ? "result" : "results"} found
            </p>
          )}
        </div>

        {filteredSections.length > 0 ? (
          <div className="space-y-14 sm:space-y-20">
            {filteredSections.map((section) => (
              <section key={section.title}>
                {/* Section heading */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                    {section.title}
                  </h2>

                  <span className="text-sm text-white">
                    {section.items.length}{" "}
                    {section.items.length === 1 ? "article" : "articles"}
                  </span>
                </div>

                {/* Article grid */}
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
                  {section.items.map((item) => (
                    <li key={item.slug} className="min-w-0">
                      <Link
                        href={`/blogs/${item.slug}`}
                        className="group flex h-full min-h-72 flex-col rounded-4xl bg-[#18181b] p-4 transition-colors duration-200 hover:bg-[#232326]  sm:p-7"
                      >
                        {/* Card icon */}
                        <div className="mb-7 flex items-center justify-between">
                          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#ff9100] text-black transition-colors">
                            <FileText
                              size={28}
                              strokeWidth={2.3}
                              aria-hidden="true"
                            />
                          </div>

                          <ArrowUpRight
                            size={21}
                            strokeWidth={2.5}
                            aria-hidden="true"
                            className="text-white transition-colors group-hover:text-[#ff9100]"
                          />
                        </div>

                        {/* Category */}
                        <span className="mb-3 text-md font-mono font-semibold  tracking-widest text-zinc-400">
                          {section.title}
                        </span>

                        {/* Article title */}
                        <h3 className="break-words text-xl font-semibold leading-snug tracking-tight text-zinc-100 sm:text-2xl">
                          {item.title}
                        </h3>

                        {/* Article description */}
                        <p className="mt-3 break-words text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {item.description}
                        </p>

                        {/* Card footer */}
                        <div className="mt-auto flex items-center gap-2 pt-8 text-sm font-medium text-zinc-100 transition-colors group-hover:text-[#ff9100]">
                          Read article
                          <ArrowRight
                            size={16}
                            strokeWidth={3}
                            aria-hidden="true"
                            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center  px-6 py-20 text-center">
            <div className="mb-6 grid h-16 w-16 place-items-center rounded-full bg-blue-800 text-white">
              <Search size={38} strokeWidth={3} />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
              {query ? "No matching articles" : "No articles yet"}
            </h2>

            <p className="mt-3 max-w-md break-all text-base leading-relaxed text-zinc-200">
              {query
                ? `Nothing matched "${search}". Try searching with a different keyword.`
                : "New articles and technical notes will appear here."}
            </p>

            {query && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-7 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

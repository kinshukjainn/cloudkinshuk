"use client";

import {
  Suspense,
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

type Article = {
  title: string;
  slug: string;
  description: string;
};

type Section = {
  title: string;
  items: Article[];
};

/* ── DESIGN TOKENS ─────────────────────────────────────────
   Same terminal-dark palette as the home page and header.
     page     #0b0e14   panel   #0f131a   border  #1f2630
     heading  #f3f6f9   body    #b6c0cc   muted   #8a96a5
     accent   #7ee787 (links, prompts, active states) */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const LINK = `text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;
const MUTED = "text-[#8a96a5]";
const KBD =
  "rounded border border-[#2a3340] bg-[#151a22] px-1.5 py-px  text-[11px] text-[#e6edf3]";

/* ── SEARCH ENGINE ─────────────────────────────────────────
   The index is built once per `sections` prop; each keystroke only runs
   cheap `includes` checks on pre-normalised strings. */
const normalize = (value: string) =>
  value.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();

type IndexEntry = {
  item: Article;
  sectionIndex: number;
  itemIndex: number;
  title: string;
  titleWords: string[];
  description: string;
  section: string;
  slug: string;
};

// Every word must match somewhere (AND search); title hits weigh most.
function scoreEntry(entry: IndexEntry, terms: string[], phrase: string) {
  let score = 0;
  for (const term of terms) {
    let termScore = 0;
    if (entry.title.includes(term)) {
      termScore += entry.titleWords.some((word) => word.startsWith(term))
        ? 10
        : 6;
    }
    if (entry.description.includes(term)) termScore += 3;
    if (entry.section.includes(term)) termScore += 2;
    if (entry.slug.includes(term)) termScore += 1;
    if (!termScore) return 0;
    score += termScore;
  }
  if (terms.length > 1 && entry.title.includes(phrase)) score += 15;
  return score;
}

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Highlight({
  text,
  pattern,
}: {
  text: string;
  pattern: RegExp | null;
}) {
  if (!pattern) return <>{text}</>;
  return (
    <>
      {text.split(pattern).map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="rounded-[2px] bg-[#7ee787]/25 px-px text-[#f3f6f9] [box-decoration-break:clone]"
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/* ── PIECES ────────────────────────────────────────────── */
function ArticleItem({
  item,
  pattern,
  top,
}: {
  item: Article;
  pattern: RegExp | null;
  top: boolean;
}) {
  return (
    <li
      className={`border-l-2 pl-5 transition-colors ${
        top ? "border-[#7ee787]" : "border-[#1f2630] hover:border-[#7ee787]/50"
      }`}
    >
      <article>
        <h3 className="text-lg font-semibold leading-snug [overflow-wrap:anywhere]">
          <Link
            href={`/blogs/${item.slug}`}
            className={`text-[#f3f6f9] decoration-[#7ee787] decoration-2 underline-offset-4 transition-colors hover:text-[#7ee787] hover:underline ${FOCUS}`}
          >
            <Highlight text={item.title} pattern={pattern} />
          </Link>
          {top && (
            <span className="ml-2 whitespace-nowrap align-middle  text-xs font-normal text-[#7ee787]">
              ↵ top match
            </span>
          )}
        </h3>
        <p className="mt-1.5 text-[16px] leading-7 text-[#b6c0cc] [overflow-wrap:anywhere]">
          <Highlight text={item.description} pattern={pattern} />
        </p>
      </article>
    </li>
  );
}

/* ── FEED ──────────────────────────────────────────────── */
// The search lives in the URL (?q=…), so a search can be shared or bookmarked.
// useSearchParams needs a Suspense boundary; the fallback is the same feed
// with an empty search, so the page still renders fully on the server.
export default function BlogFeed({ sections }: { sections: Section[] }) {
  return (
    <Suspense fallback={<Feed sections={sections} initialQuery="" />}>
      <FeedWithParams sections={sections} />
    </Suspense>
  );
}

function FeedWithParams({ sections }: { sections: Section[] }) {
  const params = useSearchParams();
  return <Feed sections={sections} initialQuery={params.get("q") ?? ""} />;
}

function Feed({
  sections,
  initialQuery,
}: {
  sections: Section[];
  initialQuery: string;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [topic, setTopic] = useState<number | null>(null);
  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Typing stays instant; filtering runs on the deferred value.
  const deferredSearch = useDeferredValue(search);
  const isStale = search !== deferredSearch;

  const index = useMemo<IndexEntry[]>(
    () =>
      sections.flatMap((section, sectionIndex) =>
        section.items.map((item, itemIndex) => {
          const title = normalize(item.title);
          return {
            item,
            sectionIndex,
            itemIndex,
            title,
            titleWords: title.split(/[^\p{L}\p{N}]+/u),
            description: normalize(item.description),
            section: normalize(section.title),
            slug: normalize(item.slug.replace(/[-_/]+/g, " ")),
          };
        }),
      ),
    [sections],
  );

  const terms = useMemo(
    () => [...new Set(normalize(deferredSearch).split(/\s+/).filter(Boolean))],
    [deferredSearch],
  );

  const pattern = useMemo(() => {
    const raw = [
      ...new Set(deferredSearch.trim().split(/\s+/).filter(Boolean)),
    ].sort((a, b) => b.length - a.length);
    return raw.length
      ? new RegExp(`(${raw.map(escapeRegExp).join("|")})`, "gi")
      : null;
  }, [deferredSearch]);

  const { visibleSections, topicCounts, totalResults } = useMemo(() => {
    const phrase = terms.join(" ");
    const buckets = sections.map(
      () => [] as { item: Article; score: number; itemIndex: number }[],
    );
    for (const entry of index) {
      const score = terms.length ? scoreEntry(entry, terms, phrase) : 1;
      if (score > 0) {
        buckets[entry.sectionIndex].push({
          item: entry.item,
          score,
          itemIndex: entry.itemIndex,
        });
      }
    }
    if (terms.length) {
      for (const bucket of buckets) {
        bucket.sort((a, b) => b.score - a.score || a.itemIndex - b.itemIndex);
      }
    }
    let list = sections
      .map((section, i) => ({
        title: section.title,
        id: `topic-${i + 1}`,
        index: i,
        best: buckets[i][0]?.score ?? 0,
        items: buckets[i].map((result) => result.item),
      }))
      .filter(
        (section) =>
          section.items.length > 0 &&
          (topic === null || section.index === topic),
      );
    // When searching, the section holding the best match comes first.
    if (terms.length) {
      list = [...list].sort((a, b) => b.best - a.best || a.index - b.index);
    }
    return {
      visibleSections: list,
      topicCounts: buckets.map((bucket) => bucket.length),
      totalResults: list.reduce(
        (total, section) => total + section.items.length,
        0,
      ),
    };
  }, [index, sections, terms, topic]);

  const totalArticles = index.length;
  const query = deferredSearch.trim();
  const topResult = query ? visibleSections[0]?.items[0] : undefined;
  const filtering = Boolean(query) || topic !== null;

  // "/" or Ctrl/⌘+K focuses the search from anywhere on the page.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Keep ?q= in sync without adding history entries or re-rendering the route.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (url.href !== window.location.href) {
      window.history.replaceState(null, "", url);
    }
  }, [query]);

  const resetAll = () => {
    setSearch("");
    setTopic(null);
    inputRef.current?.focus();
  };

  const topics = [
    {
      key: null as number | null,
      label: "all",
      count: query
        ? topicCounts.reduce((total, count) => total + count, 0)
        : totalArticles,
    },
    ...sections.map((section, i) => ({
      key: i as number | null,
      label: section.title.toLowerCase(),
      count: query ? topicCounts[i] : section.items.length,
    })),
  ];

  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]">
      <main
        id="journal-top"
        className="mx-auto w-full max-w-[42rem] scroll-mt-20 px-5 pb-16 pt-12 text-[17px] leading-8 sm:px-6 sm:pt-16"
      >
        {/* Header */}
        <header>
          <p className=" text-[13px]">
            <Link href="/" className={LINK}>
              cd ~
            </Link>
            <span className={MUTED}> / blogs</span>
          </p>
          <h1 className="mt-6 text-[28px] font-extrabold leading-tight tracking-tight text-[#f3f6f9] sm:text-4xl">
            Writing<span className="text-[#7ee787]">.</span>
          </h1>
          <p className="mt-4">
            Notes from what I build, break and learn: cloud infrastructure,
            security, networking and the occasional detour into power systems.
          </p>
          <p className={`mt-2  text-[13px] ${MUTED}`}>
            {plural(totalArticles, "article")} ·{" "}
            {plural(sections.length, "topic")}
          </p>
        </header>

        {/* Search */}
        <div className="mt-10 rounded-md border border-[#1f2630] bg-[#0f131a]">
          <label htmlFor={searchId} className="sr-only">
            Search articles
          </label>
          <div
            role="search"
            className="flex min-w-0 items-center gap-3 rounded-md px-4  text-[14px] transition-shadow focus-within:shadow-[0_0_0_1px_#7ee787]"
          >
            <span aria-hidden="true" className="shrink-0 text-[#7ee787]">
              $ grep
            </span>
            <input
              ref={inputRef}
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && topResult) {
                  event.preventDefault();
                  router.push(`/blogs/${topResult.slug}`);
                } else if (event.key === "Escape") {
                  if (search) {
                    event.preventDefault();
                    setSearch("");
                  } else {
                    inputRef.current?.blur();
                  }
                }
              }}
              placeholder="tls, hsm, aws…"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-describedby={`${searchId}-status`}
              className="min-h-12 w-full min-w-0 flex-1 bg-transparent text-[16px] text-[#f3f6f9] caret-[#7ee787] outline-none placeholder:text-[#5b6675] [&::-webkit-search-cancel-button]:hidden"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  inputRef.current?.focus();
                }}
                className={`shrink-0 px-1 py-2 text-[13px] text-[#8a96a5] transition-colors hover:text-[#f3f6f9] ${FOCUS}`}
              >
                clear
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className={`hidden shrink-0 sm:inline-block ${KBD}`}
              >
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Topic filters */}
        {sections.length > 1 && (
          <div
            role="group"
            aria-label="Filter by topic"
            className="mt-4 flex flex-wrap gap-x-1 gap-y-1  text-[13px]"
          >
            {topics.map(({ key, label, count }, i) => {
              const active = topic === key;
              return (
                <span key={label} className="inline-flex items-center gap-x-1">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[#3a4452]">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTopic(key)}
                    className={`min-h-9 px-1 decoration-2 underline-offset-[6px] transition-colors ${FOCUS} ${
                      active
                        ? "text-[#7ee787] underline"
                        : "text-[#b6c0cc] hover:text-[#f3f6f9]"
                    }`}
                  >
                    {label}{" "}
                    <span
                      className={
                        active ? "text-[#7ee787]/70" : "text-[#5b6675]"
                      }
                    >
                      {count}
                    </span>
                  </button>
                </span>
              );
            })}
          </div>
        )}

        {/* Status */}
        <div
          className={`mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1  text-[13px] leading-6 ${MUTED}`}
        >
          <p
            id={`${searchId}-status`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {filtering
              ? `${plural(totalResults, "result")}${query ? ` for “${query}”` : ""}${
                  topic !== null ? ` in ${sections[topic]?.title}` : ""
                }`
              : `showing all ${plural(totalArticles, "article")}`}
          </p>
          <p className="hidden sm:block">
            {topResult ? (
              <>
                <kbd className={KBD}>Enter</kbd> opens top match
              </>
            ) : (
              <>
                <kbd className={KBD}>/</kbd> or{" "}
                <kbd className={KBD}>Ctrl K</kbd> to search
              </>
            )}
          </p>
        </div>

        {/* Results */}
        {visibleSections.length > 0 ? (
          <div
            className={`transition-opacity duration-150 ${isStale ? "opacity-60" : "opacity-100"}`}
          >
            {visibleSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-20 pt-12"
              >
                <h2
                  id={`${section.id}-title`}
                  className="flex items-baseline justify-between gap-4 text-xl font-bold tracking-tight text-[#f3f6f9]"
                >
                  <span className="[overflow-wrap:anywhere]">
                    {section.title}
                  </span>
                  <span
                    className={`shrink-0  text-[13px] font-normal ${MUTED}`}
                  >
                    {plural(section.items.length, "article")}
                  </span>
                </h2>
                <ul className="mt-5 space-y-6">
                  {section.items.map((item) => (
                    <ArticleItem
                      key={item.slug}
                      item={item}
                      pattern={pattern}
                      top={item === topResult}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="pt-12">
            <h2 className="text-xl font-bold tracking-tight text-[#f3f6f9]">
              {filtering ? "No matching articles" : "No articles yet"}
            </h2>
            <p className="mt-3 [overflow-wrap:anywhere]">
              {filtering
                ? query
                  ? `Nothing matched “${query}”${
                      topic !== null ? ` in ${sections[topic]?.title}` : ""
                    }. Try fewer or different keywords.`
                  : "There are no articles in this topic yet."
                : "New articles and technical notes will appear here."}
            </p>
            {filtering && (
              <p className="mt-4  text-[14px]">
                <button type="button" onClick={resetAll} className={LINK}>
                  clear search and filters
                </button>
              </p>
            )}
          </div>
        )}
      </main>

      <footer className="mx-auto w-full max-w-[42rem] border-t border-[#1f2630] px-5 py-8 sm:px-6">
        <div
          className={`flex flex-wrap items-center justify-between gap-3  text-[13px] ${MUTED}`}
        >
          <p>notes on things I build, break and learn</p>
          <a href="#journal-top" className={LINK}>
            back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

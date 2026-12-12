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
  Layers3,
  CornerDownLeft,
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

/* nodejs.org-style palette (matches the home page and header). */
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84ba64]";

const surface = "min-w-0 rounded-lg border border-[#232b38] bg-[#111824]";

const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-center text-sm font-medium leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;

const darkButton =
  "border-transparent bg-transparent text-[#84ba64] hover:bg-[#161d28] hover:text-[#99cc7d] active:bg-[#1c2532]";

const lightButton =
  "border-transparent bg-[#417e38] font-semibold text-white hover:bg-[#4b9141] active:bg-[#3a7032]";

const iconSurface =
  "grid shrink-0 place-items-center rounded-md border border-[#3e7a35] bg-[#417e38]/15 text-[#99cc7d]";

const HEX_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='41.569' height='72' viewBox='0 0 41.569 72'><path d='M20.785 0L41.569 12V36L20.785 48L0 36V12ZM20.785 48V72' fill='none' stroke='rgba(255,255,255,0.07)' stroke-width='1'/></svg>",
)}")`;
const HEX_MASK =
  "radial-gradient(ellipse 55% 60% at 50% 40%, #000 15%, transparent 72%)";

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
            className="rounded-[3px] bg-[#417e38]/45 text-white [box-decoration-break:clone]"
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

/* ── PIECES ────────────────────────────────────────────── */
function Contents({ sections }: { sections: IndexedSection[] }) {
  return (
    <ul className="flex min-w-0 flex-col gap-1">
      {sections.map((section) => (
        <li key={section.id} className="min-w-0">
          <a
            href={`#${section.id}`}
            className={`group flex min-h-11 w-full min-w-0 items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium leading-snug text-[#e6edf3] transition-colors duration-150 hover:bg-[#161d28] hover:text-white motion-reduce:transition-none ${focus}`}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {section.title}
            </span>
            <span className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-[#9aa4b2]">
              {section.items.length}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 text-[#84ba64] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ArticleCard({
  item,
  pattern,
  top,
}: {
  item: Article;
  pattern: RegExp | null;
  top: boolean;
}) {
  return (
    <article className="min-w-0">
      <Link
        href={`/blogs/${item.slug}`}
        className={`group block min-w-0 rounded-lg border bg-[#111824] p-3.5 transition-colors duration-200 hover:border-[#36414f] hover:bg-[#141c28] motion-reduce:transition-none sm:p-5 lg:p-6 ${focus} ${
          top ? "border-[#3e7a35]" : "border-[#232b38]"
        }`}
      >
        <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 sm:gap-x-4">
          <span className={`${iconSurface} size-9 sm:size-10`}>
            <FileText aria-hidden="true" className="size-5" strokeWidth={1.8} />
          </span>
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 self-center">
            <h3 className="min-w-0 text-lg font-semibold leading-snug tracking-tight text-white [overflow-wrap:anywhere] sm:text-xl">
              <Highlight text={item.title} pattern={pattern} />
            </h3>
            {top && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#3e7a35] bg-[#417e38]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#c2e4b0]">
                <CornerDownLeft aria-hidden="true" className="size-3" />
                Top match
              </span>
            )}
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">
            <p className="text-base leading-7 text-[#c9d1d9] [overflow-wrap:anywhere]">
              <Highlight text={item.description} pattern={pattern} />
            </p>
            {/* A visual link label, not a nested interactive button. */}
            <span className="mt-2 inline-flex min-h-11 max-w-full items-center gap-2 text-sm font-medium text-[#84ba64] group-hover:text-[#99cc7d] group-hover:underline underline-offset-4">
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
    </article>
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
        id: `article-section-${i + 1}`,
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
      key: null,
      label: "All",
      count: query
        ? topicCounts.reduce((total, count) => total + count, 0)
        : totalArticles,
    },
    ...sections.map((section, i) => ({
      key: i,
      label: section.title,
      count: query ? topicCounts[i] : section.items.length,
    })),
  ];

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-[#0d121c] text-[#c9d1d9] antialiased scheme-dark selection:bg-[#417e38] selection:text-white">
      <main
        id="journal-top"
        className="mx-auto w-full min-w-0 max-w-6xl scroll-mt-24 px-3 pb-10 pt-5 min-[400px]:px-4 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8 lg:pt-10"
      >
        {/* Journal header */}
        <header className="relative isolate min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-10 bottom-0 -z-10"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: HEX_PATTERN,
                backgroundSize: "41.569px 72px",
                maskImage: HEX_MASK,
                WebkitMaskImage: HEX_MASK,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 40% 45% at 50% 40%, rgba(95,160,78,0.16), transparent 70%)",
              }}
            />
          </div>

          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <Link href="/" className={`${buttonBase} ${darkButton}`}>
              <ArrowLeft
                aria-hidden="true"
                className="size-4 shrink-0"
                strokeWidth={1.8}
              />
              Back to portfolio
            </Link>
            <span className="inline-flex max-w-full items-center gap-2 rounded-md border border-[#2f3846] bg-[#0a0e15] px-3 py-2 font-mono text-xs font-medium text-[#e6edf3] [overflow-wrap:anywhere]">
              <BookOpen
                aria-hidden="true"
                className="size-4 shrink-0 text-[#84ba64]"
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
            <h1 className="mt-4 max-w-full text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.1] tracking-tight text-white [overflow-wrap:anywhere]">
              My writings<span className="text-[#84ba64]">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-pretty text-lg font-medium leading-relaxed tracking-tight text-[#e6edf3] sm:text-xl lg:text-2xl">
              A personal journal of engineering, software and technology.
            </p>

            {/* Description */}
            <p className="mt-4 max-w-lg text-pretty text-base leading-7 text-[#c9d1d9]">
              Read my latest project descriptions, technical notes, and updates.
              A collection of things I build, learn, and explore.
            </p>

            {/* Subtle separator */}
            <div
              aria-hidden="true"
              className="mt-8 h-px w-24 bg-[#2f3846] sm:mt-10 sm:w-32"
            />
          </div>
        </header>

        {/* Search */}
        <div className="min-w-0 overflow-hidden rounded-lg border border-[#2a3341] bg-[#0a0e15]">
          <div className="p-3.5 sm:p-5 lg:p-6">
            <label
              htmlFor={searchId}
              className="mb-3 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]"
            >
              Search the journal
            </label>
            <div
              role="search"
              className="flex min-w-0 items-center gap-2 rounded-md border border-[#2f3846] bg-[#111824] px-3 transition-colors duration-150 focus-within:border-[#5fa04e] focus-within:ring-1 focus-within:ring-[#5fa04e] motion-reduce:transition-none sm:gap-3 sm:px-4"
            >
              <Search
                aria-hidden="true"
                className="size-5 shrink-0 text-[#9aa4b2]"
                strokeWidth={1.8}
              />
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
                placeholder="Search articles, topics and keywords…"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="go"
                aria-describedby={`${searchId}-status`}
                className="min-h-12 w-full min-w-0 flex-1 bg-transparent py-3 text-base text-white outline-none placeholder:text-[#8591a3] [&::-webkit-search-cancel-button]:hidden"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className={`grid size-10 shrink-0 place-items-center rounded-md text-[#c9d1d9] transition-colors hover:bg-white/5 hover:text-white ${focus}`}
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="hidden shrink-0 rounded-md border border-[#2f3846] bg-[#161d28] px-2 py-1 font-mono text-xs text-[#c9d1d9] sm:inline-block"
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
              className="flex gap-6 overflow-x-auto border-t border-[#232b38] px-4 [scrollbar-width:none] sm:px-5 lg:px-6"
            >
              {topics.map(({ key, label, count }) => {
                const active = topic === key;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTopic(key)}
                    className={`relative inline-flex shrink-0 items-center gap-2 rounded-sm py-3.5 text-sm font-semibold transition-colors ${focus} ${
                      active
                        ? "text-[#84ba64]"
                        : "text-[#e6edf3] hover:text-white"
                    }`}
                  >
                    {key === null && (
                      <Layers3 aria-hidden="true" className="size-4 shrink-0" />
                    )}
                    {label}
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${active ? "text-[#84ba64]" : "text-[#9aa4b2]"}`}
                    >
                      {count}
                    </span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-[#84ba64]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#232b38] px-4 py-2.5 text-sm sm:px-5 lg:px-6">
            <p
              id={`${searchId}-status`}
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="leading-relaxed text-[#c9d1d9]"
            >
              {filtering
                ? `${totalResults} ${totalResults === 1 ? "result" : "results"}${query ? ` for “${query}”` : ""}${topic !== null ? ` in ${sections[topic]?.title}` : ""}`
                : `Browse ${totalArticles} ${totalArticles === 1 ? "article" : "articles"} in ${sections.length} ${sections.length === 1 ? "category" : "categories"}.`}
            </p>
            <p className="hidden font-mono text-xs text-[#9aa4b2] sm:block">
              {topResult ? (
                <>
                  <kbd className="rounded border border-[#2f3846] bg-[#161d28] px-1.5 py-0.5 text-[#e6edf3]">
                    Enter
                  </kbd>{" "}
                  opens top match
                </>
              ) : (
                <>
                  <kbd className="rounded border border-[#2f3846] bg-[#161d28] px-1.5 py-0.5 text-[#e6edf3]">
                    /
                  </kbd>{" "}
                  or{" "}
                  <kbd className="rounded border border-[#2f3846] bg-[#161d28] px-1.5 py-0.5 text-[#e6edf3]">
                    ⌘/Ctrl K
                  </kbd>{" "}
                  to search
                </>
              )}
            </p>
          </div>
        </div>

        {visibleSections.length > 0 ? (
          <div
            className={`mt-6 grid min-w-0 grid-cols-1 items-start gap-6 transition-opacity duration-150 sm:mt-8 lg:grid-cols-[minmax(0,224px)_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,248px)_minmax(0,1fr)] xl:gap-8 ${
              isStale ? "opacity-70" : "opacity-100"
            }`}
          >
            {/* Working contents navigation on small screens. */}
            <details className="group min-w-0 rounded-lg border border-[#232b38] bg-[#111824] p-2 lg:hidden">
              <summary
                className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-md px-3 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden ${focus}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <List
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#84ba64]"
                  />
                  Contents
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#aab4c3] group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
                />
              </summary>
              <nav aria-label="Journal contents" className="p-2 pt-1">
                <Contents sections={visibleSections} />
              </nav>
            </details>

            {/* Desktop contents sidebar */}
            <aside className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] min-w-0 overflow-y-auto rounded-lg border border-[#232b38] bg-[#111824] p-3 lg:block">
              <nav aria-label="Journal contents">
                <h2 className="mb-3 flex items-center gap-2 px-2 pt-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#9aa4b2]">
                  <List
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#84ba64]"
                  />
                  Contents
                </h2>
                <Contents sections={visibleSections} />
              </nav>
            </aside>

            {/* Vertical article index — no fixed heights or clipped descriptions. */}
            <div className="min-w-0 space-y-8 sm:space-y-10">
              {visibleSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="min-w-0 scroll-mt-24"
                >
                  <div className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#232b38] pb-3 sm:mb-5">
                    <h2
                      id={`${section.id}-heading`}
                      className="min-w-0 text-xl font-semibold leading-tight tracking-tight text-white [overflow-wrap:anywhere] sm:text-2xl"
                    >
                      {section.title}
                    </h2>
                    <span className="rounded-md border border-[#2f3846] bg-[#0a0e15] px-2.5 py-1 font-mono text-xs font-medium tabular-nums text-[#c9d1d9]">
                      {section.items.length}{" "}
                      {section.items.length === 1 ? "article" : "articles"}
                    </span>
                  </div>
                  <ul className="grid min-w-0 gap-3 sm:gap-4">
                    {section.items.map((item) => (
                      <li key={item.slug} className="min-w-0">
                        <ArticleCard
                          item={item}
                          pattern={pattern}
                          top={item === topResult}
                        />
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
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {filtering ? "No matching articles" : "No articles yet"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-[#c9d1d9] [overflow-wrap:anywhere]">
              {filtering
                ? query
                  ? `Nothing matched “${query}”${topic !== null ? ` in ${sections[topic]?.title}` : ""}. Try fewer or different keywords.`
                  : "There are no articles in this topic yet."
                : "New articles and technical notes will appear here."}
            </p>
            {filtering && (
              <button
                type="button"
                onClick={resetAll}
                className={`${buttonBase} ${lightButton} mt-6`}
              >
                <X aria-hidden="true" className="size-4 shrink-0" />
                Clear search and filters
              </button>
            )}
          </div>
        )}

        <footer className="mt-12 flex min-w-0 flex-col items-start justify-between gap-4 border-t border-[#232b38] pt-6 text-sm leading-relaxed text-[#aab4c3] sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center">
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

"use client";

import {
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
   Same palette and shapes as the rest of the site.
     page     gray-900   panel   gray-800   raised  gray-700
     heading  #f3f6f9    body    #b6c0cc    muted   #97a3b2
     accent   #7ee787    match   #e3b341
   Radius steps down with size: panels 3xl, rows 2xl, controls full. */
const SHELL = "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const MUTED = "text-[#97a3b2]";
const PANEL = "rounded-3xl border border-black bg-gray-800";
const BUTTON = `inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full text-[14px] font-semibold leading-none transition duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const SOFT = `${BUTTON} bg-gray-700 px-5 text-[#f3f6f9] hover:bg-gray-600`;
const TINTED = `${BUTTON} bg-[#7ee787]/15 px-5 text-[#7ee787] ring-1 ring-inset ring-[#7ee787]/45 hover:bg-[#7ee787]/25`;
const chip = (on: boolean) =>
  `${BUTTON} px-4 tabular-nums ring-1 ring-inset sm:px-5 ${
    on
      ? "bg-[#7ee787]/15 text-[#7ee787] ring-[#7ee787]/45"
      : "bg-gray-800 text-[#b6c0cc] ring-black hover:bg-gray-700 hover:text-[#f3f6f9]"
  }`;
const KBD =
  "rounded-md bg-gray-700 px-1.5 py-0.5 font-sans text-[12px] leading-none text-[#e6edf3]";

/* ── SEARCH ENGINE ─────────────────────────────────────────
   The index is built once per `sections` prop; each keystroke only runs
   cheap `includes` checks on pre-normalised strings. */
const normalize = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

type IndexEntry = {
  item: Article;
  sectionIndex: number;
  title: string;
  titleWords: string[];
  description: string;
  section: string;
  slug: string;
};

// Every word must match somewhere (AND search); title hits weigh most.
function scoreEntry(entry: IndexEntry, terms: string[]) {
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
  if (terms.length > 1 && entry.title.includes(terms.join(" "))) score += 15;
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
  if (!pattern) return text;
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <mark
        key={i}
        className="rounded-[4px] bg-[#e3b341]/25 box-decoration-clone text-[#f7e3ae]"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/* ── SEARCH IN THE URL ─────────────────────────────────────
   The search lives in the address (?q=…), so it can be shared or bookmarked,
   and it's still there when someone comes back from an article. */
const never = () => () => {};
const readQuery = () =>
  new URLSearchParams(window.location.search).get("q") ?? "";

function writeQuery(query: string) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  if (url.href !== window.location.href)
    window.history.replaceState(null, "", url);
}

/* ── PIECES ────────────────────────────────────────────── */
const ICONS = {
  open: "M5 12h14M13 6l6 6-6 6",
  close: "M7 7l10 10M17 7 7 17",
  up: "M12 19V5M6 11l6-6 6 6",
} as const;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function ArticleRow({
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
      className={`group relative flex items-start gap-4 rounded-2xl px-4 py-4 transition-colors has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[#7ee787] ${
        top
          ? "bg-[#7ee787]/10 ring-1 ring-inset ring-[#7ee787]/35 hover:bg-[#7ee787]/15"
          : "hover:bg-gray-700/60"
      }`}
    >
      <article className="min-w-0 flex-1">
        <h3 className="text-[18px] font-semibold leading-7 [overflow-wrap:anywhere]">
          {/* The link covers the whole row. */}
          <Link
            href={`/blogs/${item.slug}`}
            className="text-[#f3f6f9] outline-none transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-[#7ee787]"
          >
            <Highlight text={item.title} pattern={pattern} />
          </Link>
        </h3>
        {item.description && (
          <p className="mt-1 text-[15px] leading-7 [overflow-wrap:anywhere]">
            <Highlight text={item.description} pattern={pattern} />
          </p>
        )}
        {top && (
          <p className="mt-1.5 text-[13px] leading-6 text-[#7ee787]">
            <span aria-hidden="true" className="pointer-coarse:hidden">
              ↵{" "}
            </span>
            top match
          </p>
        )}
      </article>
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-gray-700 text-[#f3f6f9] transition-colors group-hover:bg-[#7ee787] group-hover:text-[#0b0e14]"
      >
        <Icon name="open" />
      </span>
    </li>
  );
}

/* ── FEED ──────────────────────────────────────────────── */
export default function BlogFeed({ sections }: { sections: Section[] }) {
  const router = useRouter();
  const searchId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [topic, setTopic] = useState<number | null>(null);

  // Until someone types, the search is whatever the address says.
  const fromUrl = useSyncExternalStore(never, readQuery, () => "");
  const [typed, setTyped] = useState<string | null>(null);
  const search = typed ?? fromUrl;

  // Typing stays instant; filtering runs on the deferred value.
  const deferredSearch = useDeferredValue(search);
  const query = deferredSearch.trim();

  const index = useMemo<IndexEntry[]>(
    () =>
      sections.flatMap((section, sectionIndex) =>
        section.items.map((item) => {
          const title = normalize(item.title);
          return {
            item,
            sectionIndex,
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

  const pattern = useMemo(() => {
    const words = [...new Set(query.split(/\s+/).filter(Boolean))].sort(
      (a, b) => b.length - a.length,
    );
    return words.length
      ? new RegExp(`(${words.map(escapeRegExp).join("|")})`, "gi")
      : null;
  }, [query]);

  const { groups, counts } = useMemo(() => {
    const terms = [...new Set(normalize(query).split(/\s+/).filter(Boolean))];
    const found = sections.map((section, i) => {
      const scored = index
        .filter((entry) => entry.sectionIndex === i)
        .map((entry) => ({
          item: entry.item,
          score: terms.length ? scoreEntry(entry, terms) : 1,
        }))
        .filter(({ score }) => score > 0);
      // Equal scores keep the order of the blog index.
      if (terms.length) scored.sort((a, b) => b.score - a.score);
      return {
        title: section.title,
        index: i,
        best: scored[0]?.score ?? 0,
        items: scored.map(({ item }) => item),
      };
    });
    const shown = found.filter(
      (group) =>
        group.items.length && (topic === null || group.index === topic),
    );
    // When searching, the topic holding the best match comes first.
    if (terms.length) shown.sort((a, b) => b.best - a.best);
    return { groups: shown, counts: found.map((group) => group.items.length) };
  }, [index, sections, query, topic]);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const topResult = query ? groups[0]?.items[0] : undefined;
  const filtering = query !== "" || topic !== null;
  const inTopic = topic === null ? "" : ` in ${sections[topic]?.title}`;

  // "/" or Ctrl/⌘+K focuses the search from anywhere on the page.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const typing =
        target?.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "");
      if (
        event.key?.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey)
      ) {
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

  // Browsers limit how often the address may change, so wait for a pause.
  useEffect(() => {
    if (typed === null) return;
    const timer = setTimeout(() => writeQuery(typed.trim()), 300);
    return () => clearTimeout(timer);
  }, [typed]);

  function clear() {
    setTyped("");
    inputRef.current?.focus();
  }

  const topics = [
    {
      key: null as number | null,
      label: "all",
      count: counts.reduce((sum, count) => sum + count, 0),
    },
    ...sections.map((section, i) => ({
      key: i as number | null,
      label: section.title.toLowerCase(),
      count: counts[i],
    })),
  ];

  return (
    <div
      id="journal-top"
      className="min-h-screen bg-gray-900 text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]"
    >
      <main className={`${SHELL} pb-16 pt-8 text-[17px] leading-8 sm:pt-14`}>
        {/* Header */}
        <header>
          <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-3 text-[14px] leading-6 ${MUTED}`}
          >
            <Link href="/" className={TINTED}>
              Home
            </Link>
            / Blogs
          </nav>
          <h1 className="mt-8 text-[clamp(2.25rem,1.5rem+4vw,4rem)] font-extrabold leading-[1.05] tracking-tight text-[#f3f6f9]">
            Writing<span className="text-[#7ee787]">.</span>
          </h1>
          <p className="mt-5 max-w-[60ch]">
            Notes from what I build, break and learn: cloud infrastructure,
            security, networking and the occasional detour into power systems.
          </p>
        </header>

        {/* Search */}
        <div
          role="search"
          className="mt-10 flex min-h-14 items-center gap-3 rounded-full border border-black bg-gray-800 pl-5 pr-1.5 transition-shadow focus-within:shadow-[0_0_0_2px_#7ee787]"
        >
          <label
            htmlFor={searchId}
            className="shrink-0 text-[14px] text-[#7ee787]"
          >
            <span aria-hidden="true">$ Find</span>
            <span className="sr-only">Search articles</span>
          </label>
          <input
            ref={inputRef}
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => setTyped(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === "Enter" && topResult) {
                event.preventDefault();
                writeQuery(search.trim());
                router.push(`/blogs/${topResult.slug}`);
              } else if (event.key === "Escape") {
                event.preventDefault();
                if (search) setTyped("");
                else inputRef.current?.blur();
              }
            }}
            placeholder="search for an article…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            aria-describedby={`${searchId}-status`}
            className="h-14 w-full min-w-0 flex-1 appearance-none bg-transparent text-[16px] text-[#f3f6f9] caret-[#7ee787] outline-none placeholder:text-[#97a3b2] [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={clear}
              className={`${BUTTON} size-11 shrink-0 bg-gray-700 text-[#f3f6f9] hover:bg-gray-600`}
            >
              <Icon name="close" />
            </button>
          )}
        </div>

        {/* Topic filters */}
        {sections.length > 1 && (
          <div
            role="group"
            aria-label="Filter by topic"
            className="mt-3 flex flex-wrap gap-2"
          >
            {topics.map(({ key, label, count }) => (
              <button
                key={key ?? "all"}
                type="button"
                aria-pressed={topic === key}
                onClick={() => setTopic(key)}
                className={chip(topic === key)}
              >
                {label}
                <span className="text-[13px] font-normal opacity-80">
                  {count}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Status */}
        <div
          className={`mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1 text-[14px] leading-6 ${MUTED}`}
        >
          <p
            id={`${searchId}-status`}
            role="status"
            aria-atomic="true"
            className="min-w-0 [overflow-wrap:anywhere]"
          >
            {filtering
              ? `${plural(total, "result")}${query && ` for “${query}”`}${inTopic}`
              : `Showing all ${plural(index.length, "article")}`}
          </p>
          <p className="hidden sm:block pointer-coarse:hidden">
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

        {/* Results. The minimum height keeps the page still while filtering. */}
        <div
          className={`min-h-[60svh] transition-opacity duration-150 ${
            search === deferredSearch ? "" : "opacity-60"
          }`}
        >
          {groups.map((group) => (
            <section
              key={group.index}
              id={`topic-${group.index + 1}`}
              aria-labelledby={`topic-${group.index + 1}-title`}
              className="scroll-mt-16 pt-10"
            >
              <h2
                id={`topic-${group.index + 1}-title`}
                className="flex items-baseline justify-between gap-4 text-2xl font-bold tracking-tight text-[#f3f6f9] sm:text-[1.75rem]"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {group.title}
                </span>
                {sections.length > 1 && (
                  <span
                    className={`shrink-0 text-[14px] font-normal tracking-normal ${MUTED}`}
                  >
                    {plural(group.items.length, "article")}
                  </span>
                )}
              </h2>
              <ul
                className={`${PANEL} mt-5 grid gap-1 p-2 ${
                  group.items.length > 1 ? "lg:grid-cols-2" : ""
                }`}
              >
                {group.items.map((item) => (
                  <ArticleRow
                    key={item.slug}
                    item={item}
                    pattern={pattern}
                    top={item === topResult}
                  />
                ))}
              </ul>
            </section>
          ))}

          {!groups.length && (
            <div className={`${PANEL} mt-10 p-5 sm:p-7`}>
              <h2 className="text-xl font-bold tracking-tight text-[#f3f6f9]">
                {filtering ? "No matching articles" : "No articles yet"}
              </h2>
              <p className="mt-2 max-w-[60ch] [overflow-wrap:anywhere]">
                {!filtering
                  ? "New articles and technical notes will appear here."
                  : query
                    ? `Nothing matched “${query}”${inTopic}. Try fewer or different keywords.`
                    : "There are no articles in this topic yet."}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={() => {
                    setTopic(null);
                    clear();
                  }}
                  className={`${SOFT} mt-5`}
                >
                  clear search{sections.length > 1 && " and filters"}
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className={`${SHELL} pb-10`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-t border-gray-700 pt-6 text-[14px] leading-6 ${MUTED}`}
        >
          <p>notes on things I build, break and learn</p>
          <a href="#journal-top" className={SOFT}>
            back to top <Icon name="up" />
          </a>
        </div>
      </footer>
    </div>
  );
}

"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { copyText } from "@/app/components/CodeBlock";
import type { Heading } from "@/lib/article";

/* The interactive parts of an article page: search inside the article, copy as
   Markdown, downloads, and the contents list. */

/* ── STYLES ────────────────────────────────────────────── */
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const MUTED = "text-[#97a3b2]";
const BUTTON = `inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full text-[14px] font-semibold leading-none transition duration-150 active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const SOLID = `${BUTTON} bg-[#7ee787] px-5 text-[#0b0e14] hover:bg-[#a5f3b0]`;
const SOFT = `${BUTTON} bg-gray-700 px-4 text-[#f3f6f9] hover:bg-gray-600 sm:px-5`;
const ROUND = `${BUTTON} size-11 shrink-0 bg-gray-700 text-[#f3f6f9] hover:bg-gray-600 disabled:opacity-50 disabled:hover:bg-gray-700`;

const ICONS = {
  copy: "M9 9h9.5A1.5 1.5 0 0 1 20 10.5V19a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 19V9.5M15.5 9V5A1.5 1.5 0 0 0 14 3.5H5.5A1.5 1.5 0 0 0 4 5v8.5A1.5 1.5 0 0 0 5.5 15h3",
  check: "m5 12.5 4.5 4.5L19 7.5",
  download: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
  up: "m6 15 6-6 6 6",
  down: "m6 9 6 6 6-6",
  close: "M7 7l10 10M17 7 7 17",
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

/* ── SEARCH ENGINE ─────────────────────────────────────────
   Reads the article's text as the reader sees it, so a match can run across
   bold text, links and coloured code. */

// Buttons, line counts and other interface text inside the article.
const NOT_CONTENT =
  "style, script, button, svg, .sr-only, [aria-hidden='true'], [data-find-skip]";
const BLOCKS = "p, li, h1, h2, h3, h4, h5, h6, td, th, pre, blockquote";
const PLAIN_QUOTES: Record<string, string> = {
  "‘": "'",
  "’": "'",
  "“": '"',
  "”": '"',
};

// "Résumé" matches "resume", curly quotes match straight ones, and any run of
// spaces or line breaks counts as one space.
function fold(char: string) {
  if (/\s/.test(char)) return " ";
  if (char <= "\x7f") return char.toLowerCase();
  return (PLAIN_QUOTES[char] ?? char)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function findMatches(root: Element, query: string): Range[] {
  const needle = Array.from(query.trim(), fold).join("").replace(/ +/g, " ");
  if (!needle) return [];

  const nodes: Text[] = [];
  const nodeOf: number[] = []; // for each letter of `text`, where it came from
  const offsetOf: number[] = [];
  const lengthOf: number[] = [];
  const parts: string[] = [];
  let last = "";
  const push = (
    value: string,
    node: number,
    offset: number,
    length: number,
  ) => {
    for (const unit of value.split("")) {
      if (unit === " " && last === " ") continue;
      parts.push(unit);
      nodeOf.push(node);
      offsetOf.push(offset);
      lengthOf.push(length);
      last = unit;
    }
  };

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    (node) => {
      if (node instanceof Element)
        return node.matches(NOT_CONTENT)
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_SKIP;
      return NodeFilter.FILTER_ACCEPT;
    },
  );
  let block: Element | null = null;
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement?.closest(BLOCKS) ?? null;
    // A match never runs from one paragraph or table cell into the next.
    if (parent !== block) push("\n", -1, 0, 0);
    block = parent;
    const index = nodes.push(node) - 1;
    let offset = 0;
    for (const char of node.data) {
      push(fold(char), index, offset, char.length);
      offset += char.length;
    }
  }

  const text = parts.join("");
  const matches: Range[] = [];
  let at = text.indexOf(needle);
  while (at >= 0) {
    const end = at + needle.length - 1;
    const range = document.createRange();
    range.setStart(nodes[nodeOf[at]], offsetOf[at]);
    range.setEnd(nodes[nodeOf[end]], offsetOf[end] + lengthOf[end]);
    matches.push(range);
    at = text.indexOf(needle, end + 1);
  }
  return matches;
}

/* ── HIGHLIGHTS ────────────────────────────────────────────
   Painted by the browser on top of the page, so the article itself is never
   changed. Browsers without this feature select the current match instead. */
const FIND_CSS = `
  ::highlight(article-find) { background-color: rgb(227 179 65 / 0.3); }
  ::highlight(article-find-current) { background-color: #e3b341; color: #0b0e14; }
`;
const canHighlight = () => typeof CSS !== "undefined" && "highlights" in CSS;

function paint(matches: Range[], current: number) {
  if (canHighlight()) {
    CSS.highlights.delete("article-find");
    CSS.highlights.delete("article-find-current");
    if (!matches.length) return;
    const active = new Highlight(matches[current]);
    active.priority = 1;
    CSS.highlights.set("article-find", new Highlight(...matches));
    CSS.highlights.set("article-find-current", active);
  } else if (matches.length) {
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(matches[current]);
  }
}

// The lowest point the search bar covers while it is pinned, plus some air.
function coveredHeight(bar: HTMLElement) {
  return parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 16;
}

function reveal(range: Range, bar: HTMLElement) {
  // Long code lines and wide tables scroll sideways on their own.
  const start = range.startContainer.parentElement;
  const scroller = start?.closest<HTMLElement>("pre, [data-scroll-x]");
  if (scroller) {
    const box = scroller.getBoundingClientRect();
    const match = range.getBoundingClientRect();
    if (match.left < box.left + 16 || match.right > box.right - 16)
      scroller.scrollLeft += match.left - box.left - box.width / 3;
  }

  // The visual viewport is what's left once a phone keyboard is open.
  const height = window.visualViewport?.height ?? window.innerHeight;
  const covered = coveredHeight(bar);
  const { top, bottom } = range.getBoundingClientRect();
  if (top >= covered && bottom <= height - 60) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollBy({
    top: top - Math.max(covered, height * 0.35),
    behavior: calm ? "auto" : "smooth",
  });
}

/* ── SEARCH BAR ────────────────────────────────────────── */
function FindInArticle({ articleId }: { articleId: string }) {
  const inputId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matchesRef = useRef<Range[]>([]);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{ total: number; index: number }>();

  // Search a moment after typing stops, starting from what's on screen.
  useEffect(() => {
    const timer = setTimeout(
      () => {
        const bar = barRef.current;
        const article = document.getElementById(articleId);
        if (!bar) return;
        const matches =
          article && query.trim() ? findMatches(article, query) : [];
        matchesRef.current = matches;
        const covered = coveredHeight(bar);
        const ahead = matches.findIndex(
          (match) => match.getBoundingClientRect().bottom > covered,
        );
        const index = Math.max(0, ahead);
        paint(matches, index);
        if (matches.length) reveal(matches[index], bar);
        setResult(query.trim() ? { total: matches.length, index } : undefined);
      },
      query ? 180 : 0,
    );
    return () => clearTimeout(timer);
  }, [query, articleId]);

  useEffect(() => () => paint([], 0), []);

  function step(by: number) {
    const matches = matchesRef.current;
    if (!result || !matches.length || !barRef.current) return;
    const index = (result.index + by + matches.length) % matches.length;
    paint(matches, index);
    reveal(matches[index], barRef.current);
    setResult({ total: matches.length, index });
  }

  const searching = query.trim() !== "";
  return (
    // While you search, the bar stays in view under the site header. Otherwise
    // it scrolls away with the page. If your header is taller, raise top-20.
    <div
      ref={barRef}
      role="search"
      data-find-skip
      className={`top-20 z-30 flex flex-wrap items-center gap-x-2 rounded-[1.75rem] border border-black bg-gray-800 pl-5 pr-1.5 transition-shadow focus-within:sticky focus-within:shadow-[0_0_0_2px_#7ee787,0_12px_28px_rgb(0_0_0/0.45)] ${
        searching ? "sticky shadow-[0_12px_28px_rgb(0_0_0/0.45)]" : ""
      }`}
    >
      <style href="article-find" precedence="default">
        {FIND_CSS}
      </style>
      <label
        htmlFor={inputId}
        className="shrink-0 text-[14px] leading-none text-[#7ee787]"
      >
        <span aria-hidden="true">$ grep</span>
        <span className="sr-only">Search in this article</span>
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Enter") {
            event.preventDefault();
            step(event.shiftKey ? -1 : 1);
          }
          if (event.key === "Escape") setQuery("");
        }}
        placeholder="search this article…"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="search"
        className="h-14 w-24 min-w-0 flex-1 appearance-none bg-transparent px-1 text-[16px] text-[#f3f6f9] caret-[#7ee787] outline-none placeholder:text-[#97a3b2] [&::-webkit-search-cancel-button]:hidden"
      />
      {searching && (
        <>
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus({ preventScroll: true });
            }}
            className={`${ROUND} sm:order-last`}
          >
            <Icon name="close" />
          </button>
          <div className="flex w-full items-center justify-between gap-2 border-t border-gray-700 py-1.5 sm:w-auto sm:border-0">
            <p
              role="status"
              className={`text-[14px] leading-5 tabular-nums sm:px-2 ${
                result?.total === 0 ? "text-[#e3b341]" : MUTED
              }`}
            >
              {!result
                ? "Searching…"
                : result.total
                  ? `${result.index + 1} of ${result.total}`
                  : "No matches"}
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-label="Previous match"
                disabled={!result?.total}
                onClick={() => step(-1)}
                className={ROUND}
              >
                <Icon name="up" />
              </button>
              <button
                type="button"
                aria-label="Next match"
                disabled={!result?.total}
                onClick={() => step(1)}
                className={ROUND}
              >
                <Icon name="down" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ── COPY AND DOWNLOAD ─────────────────────────────────── */
const DOWNLOADS = [
  { format: "pdf", label: "PDF" },
  { format: "json", label: "JSON" },
  { format: "md", label: "Markdown" },
] as const;

export default function ArticleTools({
  slug,
  markdown,
  articleId,
}: {
  slug: string;
  markdown: string;
  /** The id of the element that holds the article text. */
  articleId: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={async () =>
            setStatus((await copyText(markdown)) ? "copied" : "failed")
          }
          className={SOLID}
        >
          <Icon name={status === "copied" ? "check" : "copy"} />
          {status === "copied"
            ? "markdown copied"
            : status === "failed"
              ? "couldn't copy"
              : "copy markdown"}
        </button>
        {DOWNLOADS.map(({ format, label }) => (
          <a
            key={format}
            href={`/blog-files/${encodeURIComponent(slug)}.${format}`}
            download={`${slug}.${format}`}
            className={SOFT}
          >
            <Icon name="download" />
            <span className="sr-only">Download as </span>
            {label}
          </a>
        ))}
      </div>
      <p role="status" className="sr-only">
        {status === "copied" && "Article copied as Markdown."}
        {status === "failed" &&
          "Couldn't copy the article. Download the Markdown file instead."}
      </p>
      <FindInArticle articleId={articleId} />
    </>
  );
}

/* ── CONTENTS ──────────────────────────────────────────── */
const READING_LINE = 160; // a section is current once its heading passes this

function useCurrentHeading(headings: Heading[]) {
  const [current, setCurrent] = useState<string>();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let found: string | undefined;
      for (const { id } of headings) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top === undefined) continue;
        if (top > READING_LINE) break;
        found = id;
      }
      const page = document.documentElement;
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 2)
        found = headings.at(-1)?.id;
      setCurrent(found);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [headings]);
  return current;
}

function ContentsList({
  headings,
  current,
}: {
  headings: Heading[];
  current?: string;
}) {
  return (
    <ol className="space-y-0.5">
      {headings.map(({ id, text, number, level }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={current === id ? "location" : undefined}
            className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 rounded-xl py-1.5 pr-3 text-[14px] leading-6 transition-colors ${FOCUS} ${
              level === 3 ? "pl-7" : "pl-3"
            } ${
              current === id
                ? "bg-[#7ee787]/10 text-[#f3f6f9]"
                : "text-[#97a3b2] hover:bg-gray-700/50 hover:text-[#f3f6f9]"
            }`}
          >
            <span
              className={`text-[12px] leading-6 tabular-nums ${current === id ? "text-[#7ee787]" : ""}`}
            >
              {number}
            </span>
            <span className="[overflow-wrap:anywhere]">{text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[14px] text-[#f3f6f9]">
      <span aria-hidden="true" className="text-[#7ee787]">
        ${" "}
      </span>
      {children}
    </span>
  );
}

/** A folding panel above the article on phones and tablets. */
export function ContentsPanel({ headings }: { headings: Heading[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const sections = headings.filter((heading) => heading.level === 2).length;
  return (
    <details
      ref={ref}
      className="group mt-3 rounded-3xl border border-black bg-gray-800 lg:hidden"
    >
      <summary
        className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-3xl px-5 [&::-webkit-details-marker]:hidden ${FOCUS}`}
      >
        <Prompt>
          contents{" "}
          <span className={MUTED}>
            {sections} {sections === 1 ? "section" : "sections"}
          </span>
        </Prompt>
        <span
          className={`transition-transform group-open:rotate-180 motion-reduce:transition-none ${MUTED}`}
        >
          <Icon name="down" />
        </span>
      </summary>
      <nav
        aria-label="Article contents"
        className="border-t border-gray-700 p-2"
        onClick={(event) => {
          // Fold before the jump, so the page lands in the right place.
          if ((event.target as Element).closest("a") && ref.current)
            ref.current.open = false;
        }}
      >
        <ContentsList headings={headings} />
      </nav>
    </details>
  );
}

/** A list beside the article on wide screens. */
export function ContentsSidebar({ headings }: { headings: Heading[] }) {
  const ref = useRef<HTMLElement>(null);
  const current = useCurrentHeading(headings);

  // Keep the current section visible when the list itself is long.
  useEffect(() => {
    const nav = ref.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !link) return;
    const box = nav.getBoundingClientRect();
    const row = link.getBoundingClientRect();
    if (row.top < box.top + 40 || row.bottom > box.bottom - 40)
      nav.scrollTop += row.top - box.top - box.height / 2;
  }, [current]);

  return (
    <aside className="hidden lg:block">
      <nav
        ref={ref}
        aria-label="Article contents"
        className="sticky top-24 -mx-3 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain px-0.5 pb-4 [scrollbar-color:#4b5563_transparent] [scrollbar-width:thin]"
      >
        <p className="mb-2 px-3 leading-6">
          <Prompt>contents</Prompt>
        </p>
        <ContentsList headings={headings} current={current} />
      </nav>
    </aside>
  );
}

/* ── YEAR ──────────────────────────────────────────────────
   Articles are built once, so the reader's own clock corrects the year. */
const never = () => () => {};
export function CurrentYear({ built }: { built: number }) {
  return useSyncExternalStore(
    never,
    () => new Date().getFullYear(),
    () => built,
  );
}

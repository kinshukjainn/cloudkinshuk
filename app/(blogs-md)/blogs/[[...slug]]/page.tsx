import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  cloneElement,
  createElement,
  isValidElement,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { getDoc, getAllSlugs } from "@/lib/blogs";
import { navigation } from "@/lib/navigation";
import BlogFeed from "@/app/components/BlogsFeed";
import CodeBlock from "@/app/components/CodeBlock";

type Props = { params: Promise<{ slug?: string[] }> };
type ParsedHeading = {
  id: string;
  text: string;
  number?: string;
  level: number;
};
type DocHeading = { id: string; text: string; level: number; number?: string };
type SourceNode = { position?: { start?: { line?: number } } };

/* ── DESIGN TOKENS ─────────────────────────────────────────
   Same terminal-dark palette as the rest of the site.
     page #0b0e14   panel #0f131a   border #1f2630
     heading #f3f6f9   body #b6c0cc   muted #8a96a5   accent #7ee787 */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const LINK = `text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;
const MUTED = "text-[#8a96a5]";

/* ── HELPERS ───────────────────────────────────────────── */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function nodeToText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode; alt?: string };
    return props.children == null
      ? (props.alt ?? "")
      : nodeToText(props.children);
  }
  return "";
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!?\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\\([\\`*_{}\[\]()#+.!-])/g, "$1")
    .trim();
}

// Keep the original ATX heading anchors, align the contents and article by
// source line, ignore fenced code, and disambiguate repeated heading names.
function extractHeadings(markdown: string) {
  const headings: DocHeading[] = [];
  const byLine = new Map<number, ParsedHeading>();
  const used = new Set<string>();
  let fence: { char: string; length: number } | null = null;
  let chapter = 0;
  let subsection = 0;
  const lines = markdown.split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const fenceMatch = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (
        fenceMatch &&
        fenceMatch[1][0] === fence.char &&
        fenceMatch[1].length >= fence.length &&
        !fenceMatch[2].trim()
      )
        fence = null;
      continue;
    }
    if (fenceMatch) {
      fence = { char: fenceMatch[1][0], length: fenceMatch[1].length };
      continue;
    }
    const match = /^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const level = match[1].length;
    const text = stripMarkdown(match[2]);
    const base = slugify(text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    let number: string | undefined;
    if (level === 2) {
      chapter++;
      subsection = 0;
      number = String(chapter).padStart(2, "0");
    }
    if (level === 3) {
      subsection++;
      number = `${String(chapter).padStart(2, "0")}.${subsection}`;
    }
    byLine.set(index + 1, { id, text, number, level });
    if ((level === 2 || level === 3) && number)
      headings.push({ id, text, level, number });
  }
  return { headings, byLine };
}

// Previous / next article, in the same order as the blog index.
function neighbours(slug: string) {
  const all = navigation.flatMap((section) => section.items);
  const index = all.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? all[index - 1] : null,
    next: index >= 0 && index < all.length - 1 ? all[index + 1] : null,
  };
}

/* ── ROUTING & METADATA ────────────────────────────────── */
export function generateStaticParams() {
  const paths: { slug: string[] }[] = getAllSlugs().map((slug) => ({
    slug: [slug],
  }));
  paths.push({ slug: [] });
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return {};
  const doc = getDoc(slug[0]);
  if (!doc) return {};
  return {
    title: doc.meta.title,
    description: doc.meta.description,
    alternates: { canonical: `/blogs/${slug[0]}` },
    openGraph: {
      title: doc.meta.title,
      description: doc.meta.description,
      url: `/blogs/${slug[0]}`,
      type: "article",
    },
  };
}

/* ── MARKDOWN ELEMENTS ─────────────────────────────────── */
function omitNode<T extends object>(props: T): Omit<T, "node"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { node, ...rest } = props as T & { node?: unknown };
  return rest;
}

function createMarkdownComponents(
  byLine: Map<number, ParsedHeading>,
): Components {
  const heading = (Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") =>
    function Heading({
      children,
      node,
    }: {
      children?: ReactNode;
      node?: SourceNode;
    }) {
      const text = nodeToText(children);
      const level = Number(Tag[1]);
      const line = node?.position?.start?.line;
      const candidate = line === undefined ? undefined : byLine.get(line);
      const meta = candidate?.level === level ? candidate : undefined;
      const id =
        meta?.id ??
        `${slugify(text) || "section"}${line === undefined ? "" : `-line-${line}`}`;
      const major = Tag === "h2";
      const minor = Tag === "h3";

      const className = major
        ? "mt-14 mb-4 text-[22px] font-bold leading-snug tracking-tight text-[#f3f6f9] sm:text-2xl"
        : minor
          ? "mt-10 mb-3 text-[19px] font-semibold leading-snug text-[#f3f6f9]"
          : Tag === "h1"
            ? "mt-12 mb-4 text-2xl font-bold leading-tight tracking-tight text-[#f3f6f9]"
            : `mt-8 mb-3 text-[17px] font-semibold leading-snug text-[#e6edf3] ${Tag === "h6" ? "italic" : ""}`;

      return createElement(
        Tag,
        {
          id,
          className: `group flex min-w-0 items-baseline gap-3 scroll-mt-24 [overflow-wrap:anywhere] ${className}`,
        },
        (major || minor) && meta?.number ? (
          <span
            aria-hidden="true"
            className={`shrink-0 font-mono font-normal tabular-nums text-[#7ee787] ${
              major ? "text-[15px]" : "text-[13px] opacity-80"
            }`}
          >
            {meta.number}
          </span>
        ) : null,
        <span className="min-w-0 flex-1">{children}</span>,
        major || minor ? (
          <a
            href={`#${id}`}
            aria-label={`Link to section: ${text}`}
            className={`shrink-0 font-mono text-[15px] font-normal text-[#3a4452] transition-colors hover:text-[#7ee787] ${FOCUS}`}
          >
            #
          </a>
        ) : null,
      );
    };

  return {
    h1: heading("h1"),
    h2: heading("h2"),
    h3: heading("h3"),
    h4: heading("h4"),
    h5: heading("h5"),
    h6: heading("h6"),
    p: (p) => <p className="my-5 [overflow-wrap:anywhere]" {...omitNode(p)} />,
    strong: (p) => (
      <strong className="font-semibold text-[#e6edf3]" {...omitNode(p)} />
    ),
    em: (p) => <em className="italic" {...omitNode(p)} />,
    del: (p) => (
      <del className="text-[#6e7a8a] line-through" {...omitNode(p)} />
    ),
    a: ({ children, href, ...rest }) => {
      const external = /^https?:\/\//i.test(href ?? "");
      return (
        <a
          {...omitNode(rest)}
          href={href}
          className={`${LINK} [overflow-wrap:anywhere]`}
        >
          {children}
          {external && (
            <span aria-hidden="true" className="ml-0.5 text-[0.85em]">
              ↗
            </span>
          )}
        </a>
      );
    },
    ul: ({ className, ...p }) => (
      <ul
        {...omitNode(p)}
        className={`my-5 list-outside list-disc space-y-2 pl-6 marker:text-[#7ee787] ${className ?? ""}`}
      />
    ),
    ol: (p) => (
      <ol
        className="my-5 list-outside list-decimal space-y-2 pl-7 marker:font-mono marker:text-[14px] marker:text-[#7ee787]"
        {...omitNode(p)}
      />
    ),
    li: ({ className, ...p }) => (
      <li
        {...omitNode(p)}
        className={`pl-1 [overflow-wrap:anywhere] [&>p]:my-2 [&.task-list-item]:-ml-6 [&.task-list-item]:list-none ${className ?? ""}`}
      />
    ),
    blockquote: ({ children, ...rest }) => (
      <blockquote
        {...omitNode(rest)}
        className="my-7 min-w-0 rounded-r-md border-l-2 border-[#7ee787]/70 bg-[#0f131a] py-3 pl-5 pr-4 text-[#c9d1d9] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-2"
      >
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-12 border-0 border-t border-[#1f2630]" />,
    pre: ({ children }) => {
      // Mark unlabelled fenced code as block code as well.
      const content = isValidElement<{ className?: string }>(children)
        ? cloneElement(children, {
            className:
              `${children.props.className ?? ""} doc-block-code`.trim(),
          })
        : children;
      return <CodeBlock>{content}</CodeBlock>;
    },
    code: ({ className, children, ...rest }) => {
      const block = /language-|hljs|doc-block-code/.test(className ?? "");
      return (
        <code
          {...omitNode(rest)}
          className={
            block
              ? `font-mono ${className ?? ""}`
              : "rounded-[4px] border border-[#1f2630] bg-[#161b22] px-1.5 py-px font-mono text-[0.86em] text-[#e6edf3] [overflow-wrap:anywhere]"
          }
        >
          {children}
        </code>
      );
    },
    table: (p) => (
      <div className="my-7 min-w-0 max-w-full overflow-hidden rounded-md border border-[#1f2630]">
        <div
          role="region"
          aria-label="Scrollable table"
          tabIndex={0}
          className={`min-w-0 max-w-full overflow-x-auto overscroll-x-contain ${FOCUS} focus-visible:outline-offset-[-2px]`}
        >
          <table
            className="w-full min-w-[420px] border-collapse text-left text-[15px] leading-7"
            {...omitNode(p)}
          />
        </div>
        <p className="border-t border-[#1f2630] px-4 py-1.5 font-mono text-[11px] text-[#6e7a8a] sm:hidden">
          scroll sideways to see every column →
        </p>
      </div>
    ),
    thead: (p) => (
      <thead
        className="border-b border-[#1f2630] bg-[#0f131a] font-mono text-[13px] text-[#e6edf3]"
        {...omitNode(p)}
      />
    ),
    tbody: (p) => <tbody {...omitNode(p)} />,
    tr: (p) => (
      <tr
        className="border-b border-[#1f2630] transition-colors last:border-b-0 hover:bg-[#0f131a] motion-reduce:transition-none"
        {...omitNode(p)}
      />
    ),
    th: (p) => (
      <th
        className="break-words px-4 py-2.5 align-top font-semibold"
        {...omitNode(p)}
      />
    ),
    td: (p) => (
      <td className="break-words px-4 py-2.5 align-top" {...omitNode(p)} />
    ),
    img: (p) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="mx-auto my-7 block h-auto max-w-full rounded-md border border-[#1f2630]"
        alt=""
        loading="lazy"
        decoding="async"
        {...omitNode(p)}
      />
    ),
    input: (p) => (
      <input
        className="mr-2 size-4 translate-y-0.5 accent-[#7ee787]"
        {...omitNode(p)}
      />
    ),
  };
}

/* ── CONTENTS ──────────────────────────────────────────────
   Built into this file (no separate component needed).
   - Below xl: a collapsible "contents" block at the top of the article.
   - xl and up: a sticky list in the left margin, outside the reading column.
   The section being read is highlighted with CSS scroll markers
   (scroll-target-group + :target-current) in browsers that support them;
   other browsers show the same list without the highlight. */
const CONTENTS_CSS = `
  .ck-toc { scroll-target-group: auto; }
  .ck-toc a:target-current { color: #f3f6f9; border-left-color: #7ee787; }
  .ck-toc a:target-current .ck-toc-number { color: #7ee787; }
`;

function ContentsList({ headings }: { headings: DocHeading[] }) {
  return (
    <ol className="ck-toc space-y-0.5">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 border-l-2 border-transparent py-1 text-[14px] leading-6 text-[#8a96a5] transition-colors hover:text-[#e6edf3] ${FOCUS} ${
              h.level === 3 ? "pl-6" : "pl-3"
            }`}
          >
            <span className="ck-toc-number font-mono text-[12px] leading-6 text-[#5b6675]">
              {h.number}
            </span>
            <span className="[overflow-wrap:anywhere]">{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function Contents({ headings }: { headings: DocHeading[] }) {
  const sections = headings.filter((h) => h.level === 2).length;
  return (
    <>
      <style>{CONTENTS_CSS}</style>

      {/* Phones, tablets and small laptops */}
      <details className="group mb-10 rounded-md border border-[#1f2630] bg-[#0f131a] xl:hidden">
        <summary
          className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-mono text-[13px] text-[#e6edf3] [&::-webkit-details-marker]:hidden ${FOCUS}`}
        >
          <span>
            <span aria-hidden="true" className="text-[#7ee787]">
              ${" "}
            </span>
            contents{" "}
            <span className={MUTED}>
              · {sections} {sections === 1 ? "section" : "sections"}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-[#8a96a5] transition-transform group-open:rotate-90 motion-reduce:transition-none"
          >
            ›
          </span>
        </summary>
        <nav
          aria-label="Article contents"
          className="border-t border-[#1f2630] px-2 py-3"
        >
          <ContentsList headings={headings} />
        </nav>
      </details>

      {/* Wide screens: sits in the left margin */}
      <aside className="absolute inset-y-0 right-full mr-12 hidden w-56 xl:block">
        <nav
          aria-label="Article contents"
          className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-4 [scrollbar-width:thin]"
        >
          <p className="mb-3 pl-3 font-mono text-[12px] text-[#8a96a5]">
            <span aria-hidden="true" className="text-[#7ee787]">
              ${" "}
            </span>
            contents
          </p>
          <ContentsList headings={headings} />
          <a
            href="#doc-top"
            className={`ml-3 mt-4 inline-block font-mono text-[12px] text-[#8a96a5] transition-colors hover:text-[#7ee787] ${FOCUS}`}
          >
            back to top ↑
          </a>
        </nav>
      </aside>
    </>
  );
}

/* ── PAGE ──────────────────────────────────────────────── */
export default async function DocPage({ params }: Props) {
  const { slug } = await params;

  // /blogs → the searchable feed.
  if (!slug?.length) {
    const sectionsData = navigation.map((section) => ({
      title: section.title,
      items: section.items.map((item) => ({
        title: item.title,
        slug: item.slug,
        description: getDoc(item.slug)?.meta.description || "",
      })),
    }));
    return createElement(BlogFeed, { sections: sectionsData });
  }

  // /blogs/<slug> → a single article.
  const doc = getDoc(slug[0]);
  if (!doc) notFound();
  const { headings, byLine } = extractHeadings(doc.content);
  const components = createMarkdownComponents(byLine);
  const wordCount = doc.content.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));
  const sections = headings.filter((h) => h.level === 2).length;
  const { previous, next } = neighbours(slug[0]);

  return (
    <div
      id="doc-top"
      className="min-h-screen scroll-mt-20 bg-[#0b0e14] text-[#b6c0cc] antialiased"
    >
      <main className="mx-auto w-full max-w-[42rem] px-5 pb-16 pt-12 text-[17px] leading-8 sm:px-6 sm:pt-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="font-mono text-[13px]">
          <Link href="/" className={LINK}>
            cd ~
          </Link>
          <span className={MUTED}> / </span>
          <Link href="/blogs" className={LINK}>
            blogs
          </Link>
          <span className={MUTED}> / {slug[0]}</span>
        </nav>

        {/* Title block */}
        <header className="mt-6">
          {doc.meta.title && (
            <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#f3f6f9] [overflow-wrap:anywhere] sm:text-4xl">
              {doc.meta.title}
            </h1>
          )}
          {doc.meta.description && (
            <p className="mt-4 text-[18px] leading-8 text-[#c9d1d9] [overflow-wrap:anywhere]">
              {doc.meta.description}
            </p>
          )}
          <p className={`mt-4 font-mono text-[13px] ${MUTED}`}>
            {readTime} min read · {wordCount.toLocaleString()} words
            {sections > 0 &&
              ` · ${sections} ${sections === 1 ? "section" : "sections"}`}
          </p>
        </header>

        <hr className="my-10 border-0 border-t border-[#1f2630]" />

        {/* Article (+ contents, which sits in the left margin on wide screens) */}
        <div className="relative">
          {headings.length > 0 && <Contents headings={headings} />}
          <article
            id="doc-reading-body"
            className="min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
          >
            <Markdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={components}
            >
              {doc.content}
            </Markdown>
          </article>
        </div>

        {/* Previous / next */}
        {(previous || next) && (
          <nav
            aria-label="More articles"
            className="mt-16 grid gap-6 border-t border-[#1f2630] pt-8 sm:grid-cols-2"
          >
            {previous ? (
              <div>
                <p className={`font-mono text-[12px] ${MUTED}`}>← previous</p>
                <Link
                  href={`/blogs/${previous.slug}`}
                  className={`${LINK} mt-1 inline-block leading-7`}
                >
                  {previous.title}
                </Link>
              </div>
            ) : (
              <span />
            )}
            {next && (
              <div className="sm:text-right">
                <p className={`font-mono text-[12px] ${MUTED}`}>next →</p>
                <Link
                  href={`/blogs/${next.slug}`}
                  className={`${LINK} mt-1 inline-block leading-7`}
                >
                  {next.title}
                </Link>
              </div>
            )}
          </nav>
        )}
      </main>

      <footer className="mx-auto w-full max-w-[42rem] border-t border-[#1f2630] px-5 py-8 sm:px-6">
        <div
          className={`flex flex-wrap items-center justify-between gap-3 font-mono text-[13px] ${MUTED}`}
        >
          <p>
            © {new Date().getFullYear()} Kinshuk Jain · hand-coded, no templates
          </p>
          <p className="flex gap-4">
            <Link href="/blogs" className={LINK}>
              all articles
            </Link>
            <a href="#doc-top" className={LINK}>
              back to top ↑
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

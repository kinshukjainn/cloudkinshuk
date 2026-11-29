import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { createElement, isValidElement, type ReactNode } from "react";
import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { IoArrowBack } from "react-icons/io5";
import { getDoc, getAllSlugs } from "@/lib/blogs";
import { navigation } from "@/lib/navigation";
import BlogFeed from "@/app/components/BlogsFeed";
import CodeBlock from "@/app/components/CodeBlock";

type Props = { params: Promise<{ slug?: string[] }> };

/* ── Slug helpers ──────────────────────────────────────── */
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
  if (node == null || node === false) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement(node)) {
    return nodeToText((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function stripMarkdown(text: string): string {
  return text.replace(/[`*_~]/g, "");
}

type Heading = { level: 2 | 3; text: string; id: string };

function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inCode = false;
  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const text = stripMarkdown(match[2].trim());
    const id = slugify(text);
    if (id) headings.push({ level, text, id });
  }
  return headings;
}

/* ── Metadata ──────────────────────────────────────────── */
export function generateStaticParams() {
  const paths = getAllSlugs().map((slug) => ({ slug: [slug] }));
  paths.push({ slug: [] });
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug || slug.length === 0) {
    return {};
  }
  const doc = getDoc(slug[0]);
  return { title: doc?.meta.title, description: doc?.meta.description };
}

/* ── Strip markdown `node` prop ────────────────────────── */
function omitNode<T extends object>(props: T): Omit<T, "node"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { node, ...rest } = props as T & { node?: unknown };
  return rest;
}

const anchorHeading = (Tag: "h1" | "h2" | "h3" | "h4") =>
  function HeadingWithAnchor({ children, ...rest }: { children?: ReactNode }) {
    const text = nodeToText(children);
    const id = slugify(text);
    const showAnchor = Tag === "h2" || Tag === "h3";

    const baseClass =
      Tag === "h1"
        ? "mt-10 mb-4 scroll-mt-32 break-words border-b border-white/10 pb-3 text-2xl font-semibold leading-tight tracking-tight text-neutral-100 sm:text-3xl"
        : Tag === "h2"
          ? "group relative mt-10 mb-4 scroll-mt-32 break-words border-b border-white/10 pb-2.5 text-xl font-semibold leading-tight tracking-tight text-neutral-100 sm:text-2xl"
          : Tag === "h3"
            ? "group relative mt-8 mb-3 scroll-mt-32 break-words text-lg font-semibold leading-snug text-neutral-100 sm:text-xl"
            : "mt-6 mb-2 scroll-mt-32 break-words text-base font-semibold text-neutral-100 sm:text-lg";

    return createElement(
      Tag,
      {
        id,
        className: baseClass,
        ...omitNode(rest),
      },
      showAnchor && id ? (
        <a
          href={`#${id}`}
          aria-label={`Link to ${text}`}
          className="mr-2 inline-block rounded text-sm font-normal text-neutral-500 hover:text-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-100 sm:absolute sm:-left-5 sm:mr-0 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          #
        </a>
      ) : null,
      children,
    );
  };

/* ── Markdown components ───────────────────────────────── */
const components: Components = {
  h1: anchorHeading("h1"),
  h2: anchorHeading("h2"),
  h3: anchorHeading("h3"),
  h4: anchorHeading("h4"),
  h5: (p) => (
    <h5
      className="mt-5 mb-2 scroll-mt-32 break-words text-base font-semibold text-neutral-100"
      {...omitNode(p)}
    />
  ),
  h6: (p) => (
    <h6
      className="mt-5 mb-2 scroll-mt-32 break-words text-base font-semibold italic text-neutral-100"
      {...omitNode(p)}
    />
  ),

  p: (p) => (
    <p
      className="my-4 [overflow-wrap:anywhere] text-base leading-[1.8] text-neutral-200 sm:text-[17px]"
      {...omitNode(p)}
    />
  ),
  strong: (p) => (
    <strong className="font-semibold text-neutral-50" {...omitNode(p)} />
  ),
  em: (p) => <em className="italic" {...omitNode(p)} />,
  del: (p) => (
    <del className="text-neutral-400 line-through" {...omitNode(p)} />
  ),
  a: (p) => (
    <a
      className="rounded-sm text-orange-300 underline decoration-orange-300/40 underline-offset-4 [overflow-wrap:anywhere] hover:text-orange-200 hover:decoration-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-100"
      {...omitNode(p)}
    />
  ),

  ul: (p) => (
    <ul
      className="my-4 list-outside list-disc space-y-2 pl-5 text-base leading-[1.8] text-neutral-200 marker:text-neutral-400 sm:pl-7 sm:text-[17px]"
      {...omitNode(p)}
    />
  ),
  ol: (p) => (
    <ol
      className="my-4 list-outside list-decimal space-y-2 pl-5 text-base leading-[1.8] text-neutral-200 marker:text-neutral-400 sm:pl-7 sm:text-[17px]"
      {...omitNode(p)}
    />
  ),
  li: (p) => (
    <li
      className="pl-1 leading-[1.8] [overflow-wrap:anywhere]"
      {...omitNode(p)}
    />
  ),

  blockquote: (p) => (
    <blockquote
      className="my-6 rounded-r-2xl border-l-2 border-orange-400/60 bg-white/5 px-4 py-3 italic text-neutral-300 sm:px-5 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-1.5"
      {...omitNode(p)}
    />
  ),
  hr: () => <hr className="my-9 border-0 border-t border-white/10" />,

  pre: (p) => {
    const { children } = omitNode(p);
    return (
      <div className="my-6 min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-2xl [&_pre]:overflow-x-auto [&_pre_code]:rounded-none [&_pre_code]:border-0 [&_pre_code]:p-0 [&_pre_code]:bg-transparent [&_pre_code]:text-inherit [&_pre_code]:whitespace-pre [&_pre_code]:[overflow-wrap:normal]">
        <CodeBlock>{children}</CodeBlock>
      </div>
    );
  },
  code: ({ className, children, ...rest }) => {
    const isBlock =
      /language-/.test(className ?? "") || /hljs/.test(className ?? "");
    if (isBlock) {
      return (
        <code
          className={`font-mono text-[13px] sm:text-sm ${className ?? ""}`}
          {...omitNode(rest)}
        >
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[0.88em] text-orange-200 [overflow-wrap:anywhere]"
        {...omitNode(rest)}
      >
        {children}
      </code>
    );
  },

  table: (p) => (
    <div className="my-6 w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-white/10 bg-neutral-950/50">
      <table
        className="w-full min-w-[480px] border-collapse text-sm leading-relaxed text-neutral-200 sm:text-[15px]"
        {...omitNode(p)}
      />
    </div>
  ),
  thead: (p) => <thead className="bg-white/10" {...omitNode(p)} />,
  tbody: (p) => <tbody {...omitNode(p)} />,
  tr: (p) => (
    <tr
      className="border-b border-white/10 last:border-b-0 even:bg-white/[0.03]"
      {...omitNode(p)}
    />
  ),
  th: (p) => (
    <th
      className="border-r border-white/10 px-4 py-3 text-left font-semibold text-neutral-100 last:border-r-0"
      {...omitNode(p)}
    />
  ),
  td: (p) => (
    <td
      className="border-r border-white/10 px-4 py-3 align-top text-neutral-200 last:border-r-0 [overflow-wrap:anywhere]"
      {...omitNode(p)}
    />
  ),

  img: (p) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="mx-auto my-6 block h-auto max-w-full rounded-xl border border-white/10 bg-neutral-950/40 sm:rounded-2xl"
      alt=""
      loading="lazy"
      decoding="async"
      {...omitNode(p)}
    />
  ),

  input: (p) => (
    <input
      className="mr-2 size-4 translate-y-0.5 accent-orange-400"
      {...omitNode(p)}
    />
  ),
};

/* ── Table of contents ──────────────────────────────────── */
function ContentsLinks({ headings }: { headings: Heading[] }) {
  return (
    <ul className="min-w-0 space-y-1 text-sm">
      {headings.map((heading, index) => (
        <li key={`${heading.id}-${index}`} className="min-w-0">
          <a
            href={`#${heading.id}`}
            className={`block rounded-xl px-3 py-2.5 leading-relaxed text-neutral-300 [overflow-wrap:anywhere] hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-100 ${
              heading.level === 3
                ? "ml-3 text-[13px] text-neutral-400"
                : "font-medium"
            }`}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ── PAGE ──────────────────────────────────────────────── */
export default async function DocPage({ params }: Props) {
  const { slug } = await params;

  /* ── INDEX ─────────────────────────────────────────────── */
  if (!slug || slug.length === 0) {
    const sectionsData = navigation.map((section) => ({
      title: section.title,
      items: section.items.map((item) => {
        const doc = getDoc(item.slug);
        return {
          title: item.title,
          slug: item.slug,
          description: doc?.meta.description || "",
        };
      }),
    }));

    return createElement(BlogFeed, { sections: sectionsData });
  }

  /* ── ARTICLE ───────────────────────────────────────────── */
  const doc = getDoc(slug[0]);
  if (!doc) notFound();

  const headings = extractHeadings(doc.content);
  const hasToc = headings.length > 0;

  const wordCount = doc.content.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const article = (
    <article className="mx-auto w-full min-w-0 max-w-[820px]">
      <header className="mb-8 border-b border-white/10 pb-6 sm:mb-10 sm:pb-8">
        <p className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-400 sm:text-sm">
          <span>Blog post</span>
          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-neutral-500"
          />
          <span>{readTime} min read</span>
        </p>

        {doc.meta.title && (
          <h1 className="text-[clamp(1.9rem,5vw,2.8rem)] font-semibold leading-[1.15] tracking-tight text-neutral-50 [overflow-wrap:anywhere]">
            {doc.meta.title}
          </h1>
        )}

        {doc.meta.description && (
          <p className="mt-4 text-base leading-relaxed text-neutral-300 [overflow-wrap:anywhere] sm:text-lg sm:leading-relaxed">
            {doc.meta.description}
          </p>
        )}
      </header>

      {hasToc && (
        <details className="group mb-8 rounded-2xl border border-white/10 bg-neutral-900/40 px-3 py-1 lg:hidden sm:px-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-2 text-sm font-semibold text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-100 [&::-webkit-details-marker]:hidden">
            On this page
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 shrink-0 text-neutral-400 group-open:rotate-180"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <div className="border-t border-white/10 py-2">
            <ContentsLinks headings={headings} />
          </div>
        </details>
      )}

      <div className="min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {createElement(
          Markdown,
          {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeHighlight],
            components,
          },
          doc.content,
        )}
      </div>
    </article>
  );

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark selection:bg-stone-100 selection:text-neutral-900">
      {/* Match the homepage and blog index background exactly. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-black bg-[url('/background.png')] bg-cover bg-center bg-no-repeat after:absolute after:inset-0 after:bg-black/25"
      />

      <main className="mx-auto w-full min-w-0 max-w-[1140px] px-4 py-6 sm:px-8 sm:py-10 lg:py-12">
        <nav aria-label="Blog navigation" className="mb-7 sm:mb-9">
          <Link
            href="/blogs"
            className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold leading-snug text-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.08),inset_0_-3px_6px_rgba(0,0,0,0.25)] transition-colors duration-150 hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100 motion-reduce:transition-none"
          >
            <IoArrowBack aria-hidden="true" className="size-4 shrink-0" />
            <span>Back to all articles</span>
          </Link>
        </nav>

        {hasToc ? (
          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,210px)_minmax(0,1fr)] xl:gap-12">
            <aside
              aria-label="Table of contents"
              className="hidden min-w-0 lg:sticky lg:top-32 lg:block"
            >
              <div className="max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-y-contain rounded-2xl border border-white/10 bg-neutral-900/40 p-3 shadow-[0_6px_24px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <p className="mb-2 border-b border-white/10 px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  On this page
                </p>
                <ContentsLinks headings={headings} />
              </div>
            </aside>

            {article}
          </div>
        ) : (
          article
        )}
      </main>

      <footer className="mx-auto mt-10 w-full min-w-0 max-w-[1140px] px-4 pb-8 sm:mt-14 sm:px-8">
        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 text-center text-xs leading-relaxed text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-sm">
          <span>Kinshuk Jain © {new Date().getFullYear()}</span>
          <span>Hand-coded · No templates</span>
        </div>
      </footer>
    </div>
  );
}

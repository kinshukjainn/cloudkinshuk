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
import { IoArrowBack } from "react-icons/io5";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Hash,
  Quote,
  Table2,
  FileText,
  ArrowUp,
} from "lucide-react";
import { getDoc, getAllSlugs } from "@/lib/blogs";
import { navigation } from "@/lib/navigation";
import BlogFeed from "@/app/components/BlogsFeed";
import CodeBlock from "@/app/components/CodeBlock";
import DocContent, { type DocHeading } from "@/app/components/DocContent";

type Props = { params: Promise<{ slug?: string[] }> };
type ParsedHeading = {
  id: string;
  text: string;
  number?: string;
  level: number;
};
type SourceNode = { position?: { start?: { line?: number } } };

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff]";
const textLink = `text-[#b1d5ff] transition-colors hover:text-[#e0efff] motion-reduce:transition-none ${focus}`;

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

export function generateStaticParams() {
  const paths = getAllSlugs().map((slug) => ({ slug: [slug] }));
  paths.push({ slug: [] });
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return {};
  const doc = getDoc(slug[0]);
  return { title: doc?.meta.title, description: doc?.meta.description };
}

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
        ? "group mt-12 mb-5 flex min-w-0 items-start gap-3 border-b border-[#292929] pb-3 text-2xl font-semibold leading-snug tracking-tight text-neutral-50 sm:mt-16 sm:text-[1.75rem]"
        : minor
          ? "group mt-8 mb-3 flex min-w-0 items-start gap-2.5 border-l-2 border-[#4678aa] pl-3 text-xl font-semibold leading-snug text-neutral-100 sm:mt-10 sm:text-[1.375rem]"
          : Tag === "h1"
            ? "mt-10 mb-4 border-b border-[#292929] pb-3 text-2xl font-semibold leading-tight tracking-tight text-neutral-50 sm:text-3xl"
            : `mt-7 mb-3 text-lg font-semibold leading-snug text-neutral-100 ${Tag === "h6" ? "italic" : ""}`;
      return createElement(
        Tag,
        { id, className: `${className} scroll-mt-28 [overflow-wrap:anywhere]` },
        (major || minor) && meta?.number ? (
          <span
            aria-hidden="true"
            className={
              major
                ? "mt-0.5 shrink-0 rounded-sm border border-[#29415f] bg-[#132235] px-2 py-1 font-mono text-xs font-medium leading-5 tabular-nums text-[#b1d5ff]"
                : "mt-1 shrink-0 font-mono text-xs font-medium leading-5 tabular-nums text-[#a8ccff]"
            }
          >
            {meta.number}
          </span>
        ) : null,
        <span className="min-w-0 flex-1">{children}</span>,
        major || minor ? (
          <a
            href={`#${id}`}
            aria-label={`Link to ${text}`}
            className={`mt-1 shrink-0 rounded-sm p-1 text-[#8bb6e5] hover:bg-[#172235] hover:text-white ${focus}`}
          >
            <Hash aria-hidden="true" className="size-4" />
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
    p: (p) => (
      <p
        className="my-4 text-base leading-[1.85] text-[#e5e5e5] [overflow-wrap:anywhere] sm:text-[17px]"
        {...omitNode(p)}
      />
    ),
    strong: (p) => (
      <strong className="font-semibold text-white" {...omitNode(p)} />
    ),
    em: (p) => <em className="italic" {...omitNode(p)} />,
    del: (p) => (
      <del className="text-neutral-400 line-through" {...omitNode(p)} />
    ),
    a: ({ children, href, ...rest }) => {
      const external = /^https?:\/\//i.test(href ?? "");
      return (
        <a
          {...omitNode(rest)}
          href={href}
          className={`rounded-sm underline decoration-[#6997c5]/60 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-[#b1d5ff] ${textLink}`}
        >
          {children}
          {href ? (
            external ? (
              <ArrowUpRight
                aria-hidden="true"
                className="ml-1 inline size-3.5 align-text-bottom"
              />
            ) : (
              <ArrowRight
                aria-hidden="true"
                className="ml-1 inline size-3.5 align-text-bottom"
              />
            )
          ) : null}
        </a>
      );
    },
    ul: ({ className, ...p }) => (
      <ul
        {...omitNode(p)}
        className={`my-5 list-outside list-disc space-y-2 pl-5 text-base leading-[1.85] text-[#e5e5e5] marker:text-[#8dbdff] sm:pl-6 sm:text-[17px] [&.contains-task-list]:list-none [&.contains-task-list]:pl-0 ${className ?? ""}`}
      />
    ),
    ol: (p) => (
      <ol
        className="my-5 list-outside list-decimal space-y-2 pl-6 text-base leading-[1.85] text-[#e5e5e5] marker:font-mono marker:font-semibold marker:text-[#a8ccff] sm:pl-8 sm:text-[17px]"
        {...omitNode(p)}
      />
    ),
    li: ({ className, ...p }) => (
      <li
        {...omitNode(p)}
        className={`pl-1 [overflow-wrap:anywhere] [&>p]:my-2 ${className ?? ""}`}
      />
    ),
    blockquote: ({ children, ...rest }) => (
      <blockquote
        {...omitNode(rest)}
        className="my-7 min-w-0 rounded-r-md border-l-2 border-[#78b4f5] bg-[#101923] px-4 py-4 text-neutral-200 sm:px-5"
      >
        <Quote aria-hidden="true" className="mb-2 size-5 text-[#b1d5ff]" />
        <div className="min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-2">
          {children}
        </div>
      </blockquote>
    ),
    hr: () => (
      <hr className="my-10 border-0 border-t border-[#292929] sm:my-12" />
    ),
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
              ? `font-mono text-[13px] leading-6 sm:text-sm ${className ?? ""}`
              : "rounded-sm border border-[#303b49] bg-[#121b27] px-1.5 py-0.5 font-mono text-[0.88em] text-[#c3dfff] [overflow-wrap:anywhere]"
          }
        >
          {children}
        </code>
      );
    },
    table: (p) => (
      <div className="my-7 min-w-0 max-w-full overflow-hidden rounded-md border border-[#303030] bg-[#101010]">
        <div className="flex items-center gap-2 border-b border-[#303030] bg-[#151515] px-3 py-2.5 text-xs font-medium text-neutral-300 sm:px-4">
          <Table2 aria-hidden="true" className="size-4 text-[#b1d5ff]" /> Table{" "}
          <span className="ml-auto text-[11px] text-neutral-400 sm:hidden">
            Scroll horizontally
          </span>
        </div>
        <div
          role="region"
          aria-label="Scrollable data table"
          tabIndex={0}
          className={`min-w-0 max-w-full overflow-x-auto overscroll-x-contain ${focus}`}
        >
          <table
            className="w-full min-w-[420px] border-collapse text-left text-sm leading-relaxed text-[#e5e5e5] sm:text-[15px]"
            {...omitNode(p)}
          />
        </div>
      </div>
    ),
    thead: (p) => (
      <thead
        className="border-b border-[#3b4654] bg-[#192331] text-[#d6eaff]"
        {...omitNode(p)}
      />
    ),
    tbody: (p) => <tbody {...omitNode(p)} />,
    tr: (p) => (
      <tr
        className="border-b border-[#292929] transition-colors last:border-b-0 even:bg-[#151515] hover:bg-[#19212b] motion-reduce:transition-none"
        {...omitNode(p)}
      />
    ),
    th: (p) => (
      <th
        className="border-r border-[#303030] px-3 py-3 align-top font-semibold last:border-r-0 [overflow-wrap:anywhere] sm:px-4"
        {...omitNode(p)}
      />
    ),
    td: (p) => (
      <td
        className="border-r border-[#292929] px-3 py-3 align-top last:border-r-0 [overflow-wrap:anywhere] sm:px-4"
        {...omitNode(p)}
      />
    ),
    img: (p) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="mx-auto my-6 block h-auto max-w-full rounded-md border border-[#292929] bg-black"
        alt=""
        loading="lazy"
        decoding="async"
        {...omitNode(p)}
      />
    ),
    input: (p) => (
      <input
        className="mr-2 size-4 translate-y-0.5 accent-[#78b4f5]"
        {...omitNode(p)}
      />
    ),
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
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
  const doc = getDoc(slug[0]);
  if (!doc) notFound();
  const { headings, byLine } = extractHeadings(doc.content);
  const components = createMarkdownComponents(byLine);
  const wordCount = doc.content.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div
      id="doc-top"
      className="min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark  selection:bg-[#355b89] selection:text-white"
    >
      <main className="mx-auto w-full min-w-0 max-w-[1200px] px-4 pb-10 pt-5 sm:px-6 sm:pt-8 lg:px-8 lg:pt-10">
        <nav
          aria-label="Blog navigation"
          className="mb-5 flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-[#292929] pb-3 sm:mb-7"
        >
          <Link
            href="/blogs"
            className={`group inline-flex min-h-11 min-w-0 items-center gap-2 rounded-sm text-sm font-medium ${textLink}`}
          >
            <IoArrowBack
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform motion-safe:group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />{" "}
            Back to all articles
          </Link>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300">
            <BookOpen aria-hidden="true" className="size-4 text-[#b1d5ff]" />{" "}
            Technical journal
          </span>
        </nav>

        <header className="mb-7 min-w-0 border-b border-[#292929] pb-6 sm:mb-9 sm:pb-8 lg:pl-0">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-300">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#29415f] bg-[#132235] px-2.5 py-1 text-xs font-medium text-[#b1d5ff]">
              <FileText aria-hidden="true" className="size-3.5" /> Blog post
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 aria-hidden="true" className="size-4 text-[#a8ccff]" />{" "}
              {readTime} min read
            </span>
            {headings.length > 0 && <span>{headings.length} sections</span>}
          </div>
          {doc.meta.title && (
            <h1 className="max-w-[880px] text-[clamp(2rem,5.2vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-neutral-50 [overflow-wrap:anywhere]">
              {doc.meta.title}
            </h1>
          )}
          {doc.meta.description && (
            <p className="mt-4 max-w-[78ch] text-base leading-[1.75] text-[#d4d4d4] [overflow-wrap:anywhere] sm:text-lg">
              {doc.meta.description}
            </p>
          )}
        </header>

        <div
          className={`grid min-w-0 items-start gap-5 sm:gap-7 ${headings.length ? "lg:grid-cols-[minmax(0,235px)_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,255px)_minmax(0,1fr)] xl:gap-14" : ""}`}
        >
          {headings.length > 0 && <DocContent headings={headings} />}
          <article
            id="doc-reading-body"
            className="mx-auto w-full min-w-0 max-w-[820px] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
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

        <footer className="mt-12 flex min-w-0 flex-col gap-3 border-t border-[#292929] pt-5 text-sm text-neutral-300 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-neutral-200">
              Kinshuk Jain © {new Date().getFullYear()}
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              Hand-coded · No templates
            </p>
          </div>
          <a
            href="#doc-top"
            className={`inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-medium ${textLink}`}
          >
            <ArrowUp aria-hidden="true" className="size-4" /> Back to top
          </a>
        </footer>
      </main>
    </div>
  );
}

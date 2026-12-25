import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  cloneElement,
  createElement,
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { getDoc, getAllSlugs } from "@/lib/blogs";
import { navigation } from "@/lib/navigation";
import {
  articleStats,
  extractHeadings,
  slugify,
  toMarkdown,
  type Heading,
} from "@/lib/article";
import { imageSize } from "@/lib/images";
import BlogFeed from "@/app/components/BlogsFeed";
import CodeBlock from "@/app/components/CodeBlock";
import ArticleTools, {
  ContentsPanel,
  ContentsSidebar,
  CurrentYear,
} from "@/app/components/ArticleTools";

type Props = { params: Promise<{ slug?: string[] }> };
type SourceNode = { position?: { start?: { line?: number } } };

const ARTICLE_ID = "doc-reading-body";

/* ── DESIGN TOKENS ─────────────────────────────────────────
   Same palette and shapes as the rest of the site.
     page     gray-900   panel   gray-800   raised  gray-700
     heading  #f3f6f9    body    #b6c0cc    muted   #97a3b2
     accent   #7ee787
   Radius steps down with size: panels 3xl, rows 2xl, controls full. */
const SHELL = "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8";
// Contents on the left, a comfortable reading column on the right.
const COLUMNS = "lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-12";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const MUTED = "text-[#97a3b2]";
const PANEL = "rounded-3xl border border-black bg-gray-800";
const LINK = `rounded-md text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;
const BUTTON = `inline-flex min-h-11 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14px] font-semibold leading-none transition duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const SOFT = `${BUTTON} bg-gray-700 text-[#f3f6f9] hover:bg-gray-600`;
const TINTED = `${BUTTON} bg-[#7ee787]/15 text-[#7ee787] ring-1 ring-inset ring-[#7ee787]/45 hover:bg-[#7ee787]/25`;

/* ── HELPERS ───────────────────────────────────────────── */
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
  if (slug?.length !== 1) return {};
  const doc = getDoc(slug[0]);
  if (!doc) return {};
  const { title, description } = doc.meta;
  const image = "/blogslogo.png";
  return {
    title,
    description,
    alternates: { canonical: `/blogs/${slug[0]}` },
    // These replace the layout's values as a whole, so the image and site name
    // have to be repeated here for shared links to show them.
    openGraph: {
      title,
      description,
      url: `/blogs/${slug[0]}`,
      type: "article",
      siteName: "Cloudkinshuk.in",
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/* ── MARKDOWN ELEMENTS ─────────────────────────────────── */
function omitNode<T extends object>(props: T): Omit<T, "node"> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { node, ...rest } = props as T & { node?: unknown };
  return rest;
}

async function Picture({ src, alt, ...rest }: ComponentProps<"img">) {
  const size = typeof src === "string" ? await imageSize(src) : null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      loading="lazy"
      decoding="async"
      {...rest}
      {...size}
      src={src}
      alt={alt ?? ""}
      className={`mx-auto my-7 block h-auto max-w-full rounded-2xl border border-black bg-gray-800 text-center text-[14px] leading-6 ${MUTED}`}
    />
  );
}

const HEADING_STYLES = {
  h1: "mt-14 mb-4 text-2xl font-bold leading-tight tracking-tight text-[#f3f6f9] sm:text-[1.75rem]",
  h2: "mt-16 mb-4 text-[22px] font-bold leading-snug tracking-tight text-[#f3f6f9] sm:text-[1.6rem]",
  h3: "mt-11 mb-3 text-[19px] font-semibold leading-snug text-[#f3f6f9]",
  h4: "mt-9 mb-3 text-[17px] font-semibold leading-snug text-[#e6edf3]",
  h5: "mt-8 mb-3 text-[16px] font-semibold leading-snug text-[#e6edf3]",
  h6: "mt-8 mb-3 text-[16px] font-semibold italic leading-snug text-[#e6edf3]",
};

function createMarkdownComponents(byLine: Map<number, Heading>): Components {
  const heading = (Tag: keyof typeof HEADING_STYLES) =>
    function MarkdownHeading({
      children,
      node,
      id: givenId,
    }: {
      children?: ReactNode;
      node?: SourceNode;
      id?: string;
    }) {
      const text = nodeToText(children);
      const level = Number(Tag[1]);
      const line = node?.position?.start?.line;
      const candidate = line === undefined ? undefined : byLine.get(line);
      const meta = candidate?.level === level ? candidate : undefined;
      const id =
        meta?.id ??
        givenId ??
        `${slugify(text) || "section"}${line === undefined ? "" : `-line-${line}`}`;

      return createElement(
        Tag,
        {
          id,
          className: `group flex min-w-0 items-baseline gap-3 scroll-mt-24 [overflow-wrap:anywhere] ${HEADING_STYLES[Tag]}`,
        },
        meta?.number ? (
          <span
            aria-hidden="true"
            className={`shrink-0 font-normal tabular-nums text-[#7ee787] ${
              Tag === "h2" ? "text-[15px]" : "text-[13px]"
            }`}
          >
            {meta.number}
          </span>
        ) : null,
        <span className="min-w-0">{children}</span>,
        level <= 3 ? (
          <a
            href={`#${id}`}
            data-find-skip
            aria-label={`Link to section: ${text}`}
            className={`grid size-8 shrink-0 place-items-center self-center rounded-full text-[15px] font-normal ${MUTED} opacity-0 transition hover:bg-gray-800 hover:text-[#7ee787] focus-visible:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-60 ${FOCUS}`}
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
    p: (p) => <p {...omitNode(p)} className="my-5 [overflow-wrap:anywhere]" />,
    strong: (p) => (
      <strong {...omitNode(p)} className="font-semibold text-[#f3f6f9]" />
    ),
    em: (p) => <em {...omitNode(p)} className="italic" />,
    del: (p) => <del {...omitNode(p)} className={`line-through ${MUTED}`} />,
    a: ({ children, href, ...rest }) => {
      const external = /^https?:\/\//i.test(href ?? "");
      return (
        <a
          {...omitNode(rest)}
          href={href}
          className={`${LINK} scroll-mt-28 [overflow-wrap:anywhere]`}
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
        className={`my-5 list-outside list-disc space-y-2 pl-6 marker:text-[#7ee787] [&_ol]:my-2 [&_ul]:my-2 ${className ?? ""}`}
      />
    ),
    ol: ({ className, ...p }) => (
      <ol
        {...omitNode(p)}
        className={`my-5 list-outside list-decimal space-y-2 pl-7 marker:text-[15px] marker:text-[#7ee787] [&_ol]:my-2 [&_ul]:my-2 ${className ?? ""}`}
      />
    ),
    li: ({ className, ...p }) => (
      <li
        {...omitNode(p)}
        className={`scroll-mt-28 pl-1 [overflow-wrap:anywhere] [&>p]:my-2 [&.task-list-item]:-ml-6 [&.task-list-item]:list-none ${className ?? ""}`}
      />
    ),
    blockquote: ({ children, ...rest }) => (
      <blockquote
        {...omitNode(rest)}
        className={`${PANEL} my-7 min-w-0 px-5 py-4 text-[#dbe2ea] sm:px-6 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-3`}
      >
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-14 border-0 border-t border-gray-700" />,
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
              ? className
              : "rounded-lg bg-gray-800 box-decoration-clone px-1.5 py-0.5 text-[0.86em] text-[#e6edf3] ring-1 ring-inset ring-black/60 [overflow-wrap:anywhere]"
          }
        >
          {children}
        </code>
      );
    },
    table: (p) => (
      <div className={`${PANEL} my-7 min-w-0 overflow-hidden`}>
        <div
          role="group"
          aria-label="Table"
          tabIndex={0}
          data-scroll-x
          className={`overflow-x-auto overscroll-x-contain rounded-3xl [scrollbar-color:#4b5563_transparent] [scrollbar-width:thin] ${FOCUS} focus-visible:-outline-offset-2`}
        >
          <table
            {...omitNode(p)}
            className="w-full min-w-[30rem] border-collapse text-left text-[15px] leading-7"
          />
        </div>
        <p
          data-find-skip
          className={`border-t border-black px-5 py-2 text-[13px] leading-5 sm:hidden ${MUTED}`}
        >
          Swipe sideways to see every column
        </p>
      </div>
    ),
    thead: (p) => (
      <thead
        {...omitNode(p)}
        className="bg-gray-700/50 text-[14px] text-[#f3f6f9]"
      />
    ),
    tbody: (p) => <tbody {...omitNode(p)} />,
    tr: (p) => (
      <tr
        {...omitNode(p)}
        className="border-b border-black transition-colors last:border-b-0 hover:bg-gray-700/30 motion-reduce:transition-none"
      />
    ),
    th: (p) => (
      <th
        {...omitNode(p)}
        className="break-words px-4 py-3 align-top font-semibold first:pl-5 last:pr-5"
      />
    ),
    td: (p) => (
      <td
        {...omitNode(p)}
        className="break-words px-4 py-3 align-top first:pl-5 last:pr-5"
      />
    ),
    img: (p) => <Picture {...omitNode(p)} />,
    input: (p) => (
      <input
        {...omitNode(p)}
        aria-label={p.checked ? "Done" : "Not done"}
        className="mr-2 size-4 translate-y-0.5 accent-[#7ee787]"
      />
    ),
  };
}

/* ── PREVIOUS / NEXT ───────────────────────────────────── */
function Neighbour({
  label,
  article,
  alignRight = false,
}: {
  label: string;
  article: { title: string; slug: string };
  alignRight?: boolean;
}) {
  return (
    <div
      className={`${PANEL} relative px-5 py-4 transition-colors hover:bg-gray-700/70 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[#7ee787] sm:px-6 sm:py-5 ${
        alignRight ? "sm:col-start-2 sm:text-right" : ""
      }`}
    >
      <p className={`text-[13px] leading-6 ${MUTED}`}>{label}</p>
      {/* The link covers the whole panel. */}
      <Link
        href={`/blogs/${article.slug}`}
        className="mt-0.5 inline-block font-semibold leading-7 text-[#7ee787] outline-none [overflow-wrap:anywhere] after:absolute after:inset-0 after:rounded-3xl"
      >
        {article.title}
      </Link>
    </div>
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

  // /blogs/<slug> → a single article. Anything deeper doesn't exist.
  const doc = slug.length === 1 ? getDoc(slug[0]) : null;
  if (!doc) notFound();

  const { headings, byLine } = extractHeadings(doc.content);
  const { words, minutes } = articleStats(doc.content);
  const sections = headings.filter((h) => h.level === 2).length;
  const { previous, next } = neighbours(slug[0]);

  return (
    <div
      id="doc-top"
      className="min-h-screen bg-gray-900 text-[#b6c0cc] antialiased"
    >
      <main className={`${SHELL} pb-16 pt-8 text-[17px] leading-8 sm:pt-14`}>
        <nav
          aria-label="Breadcrumb"
          className={`flex flex-wrap items-center gap-2 text-[14px] leading-6 ${MUTED}`}
        >
          <Link href="/" className={TINTED}>
            Home
          </Link>
          <Link href="/blogs" className={SOFT}>
            Blogs
          </Link>
          <span className="min-w-0 pl-2 rounded-full  bg-blue-800 text-white px-3 py-2 [overflow-wrap:anywhere]">
            / {slug[0]}
          </span>
        </nav>

        <header className="mt-8">
          {doc.meta.title && (
            <h1 className="max-w-[20em] text-[clamp(1.9rem,1.35rem+2.5vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-balance text-[#f3f6f9] [overflow-wrap:anywhere]">
              {doc.meta.title}
            </h1>
          )}
          {doc.meta.description && (
            <p className="mt-5 max-w-[60ch] text-[18px] leading-8 text-[#c9d1d9] [overflow-wrap:anywhere]">
              {doc.meta.description}
            </p>
          )}
          <p
            className={`mt-4 flex flex-wrap gap-x-5 text-[14px] leading-6 ${MUTED}`}
          >
            <span>{minutes} min read</span>
            <span>{words.toLocaleString("en")} words</span>
            {sections > 0 && (
              <span>
                {sections} {sections === 1 ? "section" : "sections"}
              </span>
            )}
          </p>
        </header>

        {/* The key resets the search when moving between articles. */}
        <div key={slug[0]} className={`mt-10 ${COLUMNS}`}>
          {headings.length > 0 && <ContentsSidebar headings={headings} />}
          <div className="min-w-0 lg:col-start-2">
            <ArticleTools
              slug={slug[0]}
              markdown={toMarkdown(doc)}
              articleId={ARTICLE_ID}
            />
            {headings.length > 0 && <ContentsPanel headings={headings} />}

            <article
              id={ARTICLE_ID}
              className="mt-10 min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
            >
              <Markdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={createMarkdownComponents(byLine)}
              >
                {doc.content}
              </Markdown>
            </article>

            {(previous || next) && (
              <nav
                aria-label="More articles"
                className="mt-16 grid gap-3 sm:grid-cols-2"
              >
                {previous && <Neighbour label="previous" article={previous} />}
                {next && <Neighbour label="next" article={next} alignRight />}
              </nav>
            )}
          </div>
        </div>
      </main>

      <footer className={`${SHELL} pb-10`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-t border-gray-700 pt-6 text-[14px] leading-6 ${MUTED}`}
        >
          <p>
            © <CurrentYear built={new Date().getFullYear()} /> Kinshuk Jain,
            hand-coded, no templates
          </p>
          <p className="flex flex-wrap gap-2">
            <Link href="/blogs" className={SOFT}>
              all articles
            </Link>
            <a href="#doc-top" className={SOFT}>
              back to top <span aria-hidden="true">↑</span>
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

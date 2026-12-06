"use client";

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  Copy,
  Check,
  Terminal,
  WrapText,
  ArrowLeftRight,
  AlertCircle,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

/* ── LANGUAGE CONFIGURATION ───────────────────────────── */

const LANGUAGE_DOTS: Record<string, string> = {
  js: "#f7df1e",
  javascript: "#f7df1e",
  mjs: "#f7df1e",
  cjs: "#f7df1e",
  ts: "#5b9bd5",
  typescript: "#5b9bd5",
  jsx: "#61dafb",
  tsx: "#61dafb",
  py: "#ffd43b",
  python: "#ffd43b",
  html: "#e57752",
  css: "#a78bfa",
  scss: "#f472b6",
  sass: "#f472b6",
  json: "#e5c07b",
  yaml: "#f87171",
  yml: "#f87171",
  bash: "#86c491",
  shell: "#86c491",
  sh: "#86c491",
  zsh: "#86c491",
  md: "#a3a3a3",
  markdown: "#a3a3a3",
  rust: "#e78b68",
  rs: "#e78b68",
  go: "#67c9e5",
  sql: "#a5b4fc",
  graphql: "#e879b9",
  gql: "#e879b9",
};

const LANGUAGE_NAMES: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  mjs: "JavaScript",
  cjs: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  jsx: "JavaScript React",
  tsx: "TypeScript React",
  py: "Python",
  python: "Python",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  sass: "Sass",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  bash: "Bash",
  shell: "Shell",
  sh: "Shell",
  zsh: "Zsh",
  md: "Markdown",
  markdown: "Markdown",
  rust: "Rust",
  rs: "Rust",
  go: "Go",
  sql: "SQL",
  graphql: "GraphQL",
  gql: "GraphQL",
};

const toolbarButton =
  "inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-sm px-2.5 py-2 text-xs font-medium transition-colors duration-150 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff] motion-reduce:transition-none sm:px-3";

/* ── TYPES ────────────────────────────────────────────── */

type CodeBlockProps = {
  children: ReactNode;
};

type CopyStatus = "idle" | "copied" | "failed";

/* ── HELPERS ──────────────────────────────────────────── */

function extractLanguage(node: ReactNode): string | null {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = extractLanguage(child);

      if (found) return found;
    }

    return null;
  }

  if (isValidElement(node)) {
    const props = node.props as {
      className?: string;
      children?: ReactNode;
    };

    const match = /language-([\w-]+)/.exec(props.className ?? "");

    return match?.[1]?.toLowerCase() ?? extractLanguage(props.children);
  }

  return null;
}

function extractText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") {
    return "";
  }

  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }

  if (isValidElement(node)) {
    const props = node.props as {
      children?: ReactNode;
    };

    return extractText(props.children);
  }

  return "";
}

/* ── CODE BLOCK ───────────────────────────────────────── */

export default function CodeBlock({ children }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);

  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const [wrapCode, setWrapCode] = useState(false);

  const reducedMotion = useReducedMotion();

  const language = extractLanguage(children);

  const languageName = language
    ? (LANGUAGE_NAMES[language] ?? language)
    : "Plain text";

  const languageColor = language
    ? (LANGUAGE_DOTS[language] ?? "#a3a3a3")
    : "#a3a3a3";

  const rawCode = extractText(children).replace(/\n$/, "");

  const lineCount = rawCode ? rawCode.split("\n").length : 0;

  const copied = copyStatus === "copied";
  const failed = copyStatus === "failed";

  /* Clean up the clipboard feedback timer. */

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) {
        clearTimeout(copyTimer.current);
      }
    };
  }, []);

  /* ── CLIPBOARD ─────────────────────────────────────── */

  async function handleCopy() {
    const text = (preRef.current?.textContent ?? rawCode).replace(/\n$/, "");

    if (copyTimer.current !== null) {
      clearTimeout(copyTimer.current);
    }

    let success = false;

    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      // Compatibility fallback for older browsers.
      const textarea = document.createElement("textarea");

      const previousFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);

      try {
        textarea.select();
        success = document.execCommand("copy");
      } catch {
        success = false;
      } finally {
        textarea.remove();
        previousFocus?.focus({ preventScroll: true });
      }
    }

    setCopyStatus(success ? "copied" : "failed");

    copyTimer.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 2000);
  }

  return (
    <div
      className="fluent-code-block my-6 w-full min-w-0 max-w-full overflow-hidden rounded-md border border-[#303030] bg-[#0a0a0a] sm:my-8"
      data-wrap={wrapCode}
    >
      {/*
        Scoped syntax highlighting.
        These colors affect only this code block,
        not other highlighted elements on the page.
      */}

      <style>{`
        .fluent-code-block .hljs {
          color: #d4d4d4 !important;
          background: transparent !important;
        }

        .fluent-code-block .hljs-keyword,
        .fluent-code-block .hljs-selector-tag,
        .fluent-code-block .hljs-literal {
          color: #c586c0 !important;
        }

        .fluent-code-block .hljs-string,
        .fluent-code-block .hljs-regexp,
        .fluent-code-block .hljs-meta .hljs-string {
          color: #ce9178 !important;
        }

        .fluent-code-block .hljs-comment,
        .fluent-code-block .hljs-quote {
          color: #92b582 !important;
          font-style: italic;
        }

        .fluent-code-block .hljs-number {
          color: #b5cea8 !important;
        }

        .fluent-code-block .hljs-built_in,
        .fluent-code-block .hljs-builtin-name,
        .fluent-code-block .hljs-type,
        .fluent-code-block .hljs-class,
        .fluent-code-block .hljs-title.class_ {
          color: #4ec9b0 !important;
        }

        .fluent-code-block .hljs-function,
        .fluent-code-block .hljs-title.function_ {
          color: #dcdcaa !important;
        }

        .fluent-code-block .hljs-variable,
        .fluent-code-block .hljs-template-variable,
        .fluent-code-block .hljs-params,
        .fluent-code-block .hljs-property,
        .fluent-code-block .hljs-attr {
          color: #9cdcfe !important;
        }

        .fluent-code-block .hljs-title,
        .fluent-code-block .hljs-section {
          color: #dcdcaa !important;
        }

        .fluent-code-block .hljs-tag,
        .fluent-code-block .hljs-name {
          color: #569cd6 !important;
        }

        .fluent-code-block .hljs-attribute,
        .fluent-code-block .hljs-selector-class,
        .fluent-code-block .hljs-selector-id {
          color: #d7ba7d !important;
        }

        .fluent-code-block .hljs-meta,
        .fluent-code-block .hljs-symbol {
          color: #c8c8c8 !important;
        }

        .fluent-code-block .hljs-link {
          color: #b1d5ff !important;
          text-decoration: underline;
        }

        .fluent-code-block .hljs-addition {
          color: #a8d5a2 !important;
          background-color: #14251a !important;
        }

        .fluent-code-block .hljs-deletion {
          color: #f2a6a6 !important;
          background-color: #301717 !important;
        }

        .fluent-code-block .hljs-punctuation,
        .fluent-code-block .hljs-operator {
          color: #d4d4d4 !important;
        }

        .fluent-code-block[data-wrap="true"] pre,
        .fluent-code-block[data-wrap="true"] pre code {
          white-space: pre-wrap !important;
          overflow-wrap: anywhere !important;
          word-break: break-word !important;
        }

        .fluent-code-block[data-wrap="false"] pre,
        .fluent-code-block[data-wrap="false"] pre code {
          white-space: pre !important;
          overflow-wrap: normal !important;
          word-break: normal !important;
        }
      `}</style>

      {/* ── EDITOR TOOLBAR ────────────────────────────── */}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#303030] bg-[#151515] px-3 py-1.5 sm:px-4">
        {/* Language information */}

        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <Terminal
            aria-hidden="true"
            strokeWidth={1.8}
            className="size-4 shrink-0 text-[#b1d5ff]"
          />

          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: languageColor }}
          />

          <span
            title={languageName}
            className="min-w-0 truncate text-xs font-semibold tracking-wide text-neutral-100 sm:text-sm"
          >
            {languageName}
          </span>

          <span className="hidden shrink-0 text-xs tabular-nums text-neutral-400 md:inline">
            {lineCount} {lineCount === 1 ? "line" : "lines"}
          </span>
        </div>

        {/* Editor actions */}

        <div className="flex shrink-0 items-center gap-1">
          <motion.button
            type="button"
            aria-label={wrapCode ? "Disable word wrap" : "Enable word wrap"}
            aria-pressed={wrapCode}
            title={wrapCode ? "Disable word wrap" : "Enable word wrap"}
            onClick={() => setWrapCode((value) => !value)}
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            className={`${toolbarButton} ${
              wrapCode
                ? "bg-[#182538] text-[#b1d5ff]"
                : "text-neutral-300 hover:text-white"
            }`}
          >
            {wrapCode ? (
              <ArrowLeftRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            ) : (
              <WrapText
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.8}
              />
            )}

            <span className="hidden sm:inline">
              {wrapCode ? "Unwrap" : "Wrap"}
            </span>
          </motion.button>

          <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#363636]" />

          <motion.button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            className={`${toolbarButton} ${
              copied
                ? "bg-emerald-500/10 text-emerald-300"
                : failed
                  ? "bg-red-500/10 text-red-300"
                  : "text-neutral-300 hover:text-white"
            }`}
          >
            <motion.span
              key={copyStatus}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.15,
              }}
              className="grid shrink-0 place-items-center"
            >
              {copied ? (
                <Check aria-hidden="true" className="size-4" />
              ) : failed ? (
                <AlertCircle aria-hidden="true" className="size-4" />
              ) : (
                <Copy aria-hidden="true" className="size-4" strokeWidth={1.8} />
              )}
            </motion.span>

            <span>{copied ? "Copied" : failed ? "Retry" : "Copy"}</span>
          </motion.button>
        </div>
      </div>

      {/* Accessible clipboard feedback */}

      <span role="status" className="sr-only">
        {copied
          ? "Code copied to clipboard."
          : failed
            ? "Unable to copy code. Please try again."
            : ""}
      </span>

      {/* ── SOURCE CODE ───────────────────────────────── */}

      <pre
        ref={preRef}
        tabIndex={0}
        aria-label={`${languageName} source code`}
        className="m-0 block w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain bg-[#0a0a0a] px-3 py-4 font-mono text-[13px] leading-[1.85] text-[#d4d4d4] [tab-size:2] [scrollbar-width:thin] [scrollbar-color:#424242_#0a0a0a] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#78b4f5] sm:px-5 sm:py-5 sm:text-sm lg:px-6 [&>code]:block [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      >
        {children}
      </pre>

      {/* ── EDITOR STATUS BAR ─────────────────────────── */}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#252525] bg-[#101010] px-3 py-2 text-[11px] leading-relaxed text-neutral-400 sm:px-4">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <span className="tabular-nums">
            {lineCount} {lineCount === 1 ? "line" : "lines"}
          </span>

          <span>UTF-8</span>

          <span className="hidden sm:inline">Read only</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full ${
              wrapCode ? "bg-[#78b4f5]" : "bg-neutral-500"
            }`}
          />

          <span>Word wrap {wrapCode ? "on" : "off"}</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ── LANGUAGES ─────────────────────────────────────────── */
const LANGUAGE_DOTS: Record<string, string> = {
  js: "#f1e05a",
  javascript: "#f1e05a",
  mjs: "#f1e05a",
  cjs: "#f1e05a",
  ts: "#3178c6",
  typescript: "#3178c6",
  jsx: "#61dafb",
  tsx: "#61dafb",
  py: "#ffd43b",
  python: "#ffd43b",
  html: "#e34c26",
  css: "#a78bfa",
  scss: "#f472b6",
  sass: "#f472b6",
  json: "#e3b341",
  yaml: "#f85149",
  yml: "#f85149",
  bash: "#7ee787",
  shell: "#7ee787",
  sh: "#7ee787",
  zsh: "#7ee787",
  console: "#7ee787",
  md: "#8a96a5",
  markdown: "#8a96a5",
  rust: "#dea584",
  rs: "#dea584",
  go: "#00add8",
  sql: "#a5b4fc",
  graphql: "#e535ab",
  gql: "#e535ab",
  c: "#a8b9cc",
  cpp: "#f34b7d",
  java: "#b07219",
  ini: "#8a96a5",
  toml: "#9c4221",
  dockerfile: "#384d54",
  nginx: "#009639",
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
  console: "Console",
  md: "Markdown",
  markdown: "Markdown",
  rust: "Rust",
  rs: "Rust",
  go: "Go",
  sql: "SQL",
  graphql: "GraphQL",
  gql: "GraphQL",
  c: "C",
  cpp: "C++",
  java: "Java",
  ini: "INI",
  toml: "TOML",
  dockerfile: "Dockerfile",
  nginx: "Nginx",
};

const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const TOOL_BUTTON = `inline-flex min-h-9 items-center px-2 font-mono text-[12px] transition-colors ${FOCUS}`;

type CopyStatus = "idle" | "copied" | "failed";

/* ── HELPERS ───────────────────────────────────────────── */
function extractLanguage(node: ReactNode): string | null {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = extractLanguage(child);
      if (found) return found;
    }
    return null;
  }
  if (isValidElement(node)) {
    const props = node.props as { className?: string; children?: ReactNode };
    const match = /language-([\w-]+)/.exec(props.className ?? "");
    return match?.[1]?.toLowerCase() ?? extractLanguage(props.children);
  }
  return null;
}

function extractText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement(node)) {
    return extractText((node.props as { children?: ReactNode }).children);
  }
  return "";
}

/* ── CODE BLOCK ────────────────────────────────────────── */
export default function CodeBlock({ children }: { children: ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [wrapCode, setWrapCode] = useState(false);

  const language = extractLanguage(children);
  const languageName = language
    ? (LANGUAGE_NAMES[language] ?? language)
    : "Plain text";
  const languageColor = language
    ? (LANGUAGE_DOTS[language] ?? "#8a96a5")
    : "#8a96a5";
  const rawCode = extractText(children).replace(/\n$/, "");
  const lineCount = rawCode ? rawCode.split("\n").length : 0;
  const copied = copyStatus === "copied";
  const failed = copyStatus === "failed";

  useEffect(
    () => () => {
      if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    },
    [],
  );

  async function handleCopy() {
    const text = (preRef.current?.textContent ?? rawCode).replace(/\n$/, "");
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);

    let success = false;
    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      // Fallback for older browsers and non-secure contexts.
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
    copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
  }

  return (
    <div
      className="ck-code my-7 w-full min-w-0 max-w-full overflow-hidden rounded-md border border-[#1f2630] bg-[#0f131a]"
      data-wrap={wrapCode}
    >
      {/* Syntax colours scoped to code blocks (GitHub-dark style, matches the site). */}
      <style>{`
        .ck-code .hljs { color: #e6edf3 !important; background: transparent !important; }
        .ck-code .hljs-keyword, .ck-code .hljs-selector-tag, .ck-code .hljs-literal,
        .ck-code .hljs-doctag, .ck-code .hljs-meta .hljs-keyword { color: #ff7b72 !important; }
        .ck-code .hljs-string, .ck-code .hljs-regexp,
        .ck-code .hljs-meta .hljs-string { color: #a5d6ff !important; }
        .ck-code .hljs-comment, .ck-code .hljs-quote { color: #8b949e !important; font-style: italic; }
        .ck-code .hljs-number, .ck-code .hljs-variable, .ck-code .hljs-template-variable,
        .ck-code .hljs-attr, .ck-code .hljs-attribute, .ck-code .hljs-property,
        .ck-code .hljs-params, .ck-code .hljs-operator { color: #79c0ff !important; }
        .ck-code .hljs-built_in, .ck-code .hljs-builtin-name, .ck-code .hljs-type,
        .ck-code .hljs-class, .ck-code .hljs-title.class_ { color: #ffa657 !important; }
        .ck-code .hljs-title, .ck-code .hljs-title.function_, .ck-code .hljs-function,
        .ck-code .hljs-section { color: #d2a8ff !important; }
        .ck-code .hljs-tag, .ck-code .hljs-name, .ck-code .hljs-selector-id,
        .ck-code .hljs-selector-class, .ck-code .hljs-bullet { color: #7ee787 !important; }
        .ck-code .hljs-meta, .ck-code .hljs-symbol { color: #8b949e !important; }
        .ck-code .hljs-link { color: #a5d6ff !important; text-decoration: underline; }
        .ck-code .hljs-addition { color: #aff5b4 !important; background-color: #033a16 !important; }
        .ck-code .hljs-deletion { color: #ffdcd7 !important; background-color: #67060c !important; }
        .ck-code .hljs-punctuation { color: #c9d1d9 !important; }
        .ck-code .hljs-emphasis { font-style: italic; }
        .ck-code .hljs-strong { font-weight: 600; }
        .ck-code[data-wrap="true"] pre, .ck-code[data-wrap="true"] pre code {
          white-space: pre-wrap !important; overflow-wrap: anywhere !important; word-break: break-word !important;
        }
        .ck-code[data-wrap="false"] pre, .ck-code[data-wrap="false"] pre code {
          white-space: pre !important; overflow-wrap: normal !important; word-break: normal !important;
        }
      `}</style>

      {/* Toolbar */}
      <div className="flex min-w-0 items-center justify-between gap-3 border-b border-[#1f2630] pl-4 pr-2">
        <p className="flex min-w-0 items-center gap-2 font-mono text-[12px] text-[#8a96a5]">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: languageColor }}
          />
          <span title={languageName} className="truncate text-[#e6edf3]">
            {languageName}
          </span>
          <span className="hidden shrink-0 sm:inline">
            · {lineCount} {lineCount === 1 ? "line" : "lines"}
          </span>
        </p>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            aria-pressed={wrapCode}
            aria-label={wrapCode ? "Turn off word wrap" : "Turn on word wrap"}
            onClick={() => setWrapCode((value) => !value)}
            className={`${TOOL_BUTTON} ${wrapCode ? "text-[#7ee787]" : "text-[#8a96a5] hover:text-[#f3f6f9]"}`}
          >
            {wrapCode ? "unwrap" : "wrap"}
          </button>
          <span
            aria-hidden="true"
            className="font-mono text-[12px] text-[#3a4452]"
          >
            /
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className={`${TOOL_BUTTON} ${
              copied
                ? "text-[#7ee787]"
                : failed
                  ? "text-[#f85149]"
                  : "text-[#8a96a5] hover:text-[#f3f6f9]"
            }`}
          >
            {copied ? "copied ✓" : failed ? "retry" : "copy"}
          </button>
        </div>
      </div>

      <span role="status" className="sr-only">
        {copied
          ? "Code copied to clipboard."
          : failed
            ? "Couldn't copy the code. Try again."
            : ""}
      </span>

      {/* Source */}
      <pre
        ref={preRef}
        tabIndex={0}
        aria-label={`${languageName} source code`}
        className="m-0 block w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain px-4 py-4 font-mono text-[13px] leading-[1.75] text-[#e6edf3] [tab-size:2] [scrollbar-color:#2a3340_#0f131a] [scrollbar-width:thin] focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#7ee787] sm:px-5 sm:text-[13.5px] [&>code]:block [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      >
        {children}
      </pre>

      {/* Status bar */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#1f2630] px-4 py-1.5 font-mono text-[11px] text-[#6e7a8a]">
        <span>
          {lineCount} {lineCount === 1 ? "line" : "lines"} · UTF-8 · read only
        </span>
        <span>
          <span
            aria-hidden="true"
            className={wrapCode ? "text-[#7ee787]" : "text-[#3a4452]"}
          >
            ●{" "}
          </span>
          word wrap {wrapCode ? "on" : "off"}
        </span>
      </div>
    </div>
  );
}

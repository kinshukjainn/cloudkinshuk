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
  md: "#97a3b2",
  markdown: "#97a3b2",
  rust: "#dea584",
  rs: "#dea584",
  go: "#00add8",
  sql: "#a5b4fc",
  graphql: "#e535ab",
  gql: "#e535ab",
  c: "#a8b9cc",
  cpp: "#f34b7d",
  java: "#b07219",
  ini: "#97a3b2",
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

/* ── SYNTAX COLOURS ────────────────────────────────────────
   GitHub-dark style, to match the site. React adds this to the page once, no
   matter how many code blocks an article has. */
const CODE_CSS = `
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
`;

/* ── STYLES ────────────────────────────────────────────── */
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const TOOL_BUTTON = `inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold leading-none transition duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const TOOL_OFF = "bg-gray-700 text-[#f3f6f9] hover:bg-gray-600";
const TOOL_ON =
  "bg-[#7ee787]/15 text-[#7ee787] ring-1 ring-inset ring-[#7ee787]/45";

/* ── HELPERS ───────────────────────────────────────────── */
/** Copies text, with a fallback for older and in-app browsers. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    const previous = document.activeElement;
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    }
  }
}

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
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [wrap, setWrap] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const language = extractLanguage(children);
  const name = language ? (LANGUAGE_NAMES[language] ?? language) : "Plain text";
  const dot = (language && LANGUAGE_DOTS[language]) || "#97a3b2";
  const code = extractText(children).replace(/\n$/, "");
  const lines = code ? code.split("\n").length : 0;

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <div
      className="ck-code my-7 w-full min-w-0 overflow-hidden rounded-3xl border border-black bg-gray-800"
      data-wrap={wrap}
    >
      <style href="ck-code" precedence="default">
        {CODE_CSS}
      </style>

      {/* Toolbar */}
      <div
        data-find-skip
        className="flex min-w-0 items-center justify-between gap-3 py-2 pl-5 pr-2"
      >
        <p className="flex min-w-0 items-center gap-2.5 text-[13px] leading-5 text-[#97a3b2]">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: dot }}
          />
          <span title={name} className="truncate font-semibold text-[#e6edf3]">
            {name}
          </span>
          <span className="hidden shrink-0 sm:inline">
            {lines} {lines === 1 ? "line" : "lines"}
          </span>
        </p>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            aria-pressed={wrap}
            aria-label="Wrap long lines"
            onClick={() => setWrap((on) => !on)}
            className={`${TOOL_BUTTON} ${wrap ? TOOL_ON : TOOL_OFF}`}
          >
            wrap
          </button>
          <button
            type="button"
            onClick={async () => {
              const text = preRef.current?.textContent ?? code;
              const copied = await copyText(text.replace(/\n$/, ""));
              setStatus(copied ? "copied" : "failed");
            }}
            className={`${TOOL_BUTTON} ${
              status === "copied"
                ? TOOL_ON
                : status === "failed"
                  ? "bg-[#f85149]/15 text-[#ff8f88]"
                  : TOOL_OFF
            }`}
          >
            {status === "copied"
              ? "copied ✓"
              : status === "failed"
                ? "retry"
                : "copy"}
            <span className="sr-only"> code</span>
          </button>
        </div>
      </div>

      <span role="status" className="sr-only">
        {status === "copied" && "Code copied to clipboard."}
        {status === "failed" && "Couldn't copy the code. Try again."}
      </span>

      {/* Source */}
      <pre
        ref={preRef}
        role="group"
        tabIndex={0}
        aria-label={`${name} source code`}
        className="m-0 block w-full min-w-0 overflow-x-auto overscroll-x-contain rounded-b-3xl border-t border-black bg-[#0b0e14] px-5 py-4 text-[13px] leading-[1.75] text-[#e6edf3] [scrollbar-color:#4b5563_transparent] [scrollbar-width:thin] [tab-size:2] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7ee787] sm:text-[13.5px] [&>code]:block [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      >
        {children}
      </pre>
    </div>
  );
}

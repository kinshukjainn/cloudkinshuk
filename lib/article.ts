/* Helpers shared by the article page and its PDF, JSON and Markdown downloads. */

export const SITE_URL = "https://cloudkinshuk.in";
export const AUTHOR = "Kinshuk Jain";

export type Heading = {
  id: string;
  text: string;
  level: number;
  number?: string;
};

export type Article = {
  meta: { title?: string; description?: string };
  content: string;
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripMarkdown(text: string): string {
  return (
    text
      .replace(/!?\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[`*~]/g, "")
      // Only underscores around words are formatting. user_id keeps its own.
      .replace(/(^|[\s(])_+(?=\S)/g, "$1")
      .replace(/(\S)_+(?=$|[\s).,:;!?])/g, "$1")
      .replace(/\\([\\`*_{}\[\]()#+.!-])/g, "$1")
      .trim()
  );
}

// Finds the "## headings", skips fenced code, numbers chapters and sections,
// and gives repeated headings their own id. Keyed by line so the page and the
// PDF can match each heading to its entry.
export function extractHeadings(markdown: string) {
  const headings: Heading[] = [];
  const byLine = new Map<number, Heading>();
  const used = new Set<string>();
  let fence: { char: string; length: number } | null = null;
  let chapter = 0;
  let subsection = 0;

  markdown.split(/\r?\n/).forEach((line, index) => {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      const closes =
        marker &&
        marker[1][0] === fence.char &&
        marker[1].length >= fence.length &&
        !marker[2].trim();
      if (closes) fence = null;
      return;
    }
    if (marker) {
      fence = { char: marker[1][0], length: marker[1].length };
      return;
    }

    const match = /^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/.exec(line);
    if (!match) return;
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
    } else if (level === 3) {
      subsection++;
      number = `${String(chapter).padStart(2, "0")}.${subsection}`;
    }

    const heading: Heading = { id, text, level, number };
    byLine.set(index + 1, heading);
    if (number) headings.push(heading);
  });

  return { headings, byLine };
}

export function articleStats(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return { words, minutes: Math.max(1, Math.ceil(words / 200)) };
}

/** The article as one Markdown file: title, description, then the text. */
export function toMarkdown({ meta, content }: Article) {
  const hasTitle = /^\s*#\s/.test(content);
  return [
    !hasTitle && meta.title && `# ${meta.title}`,
    !hasTitle && meta.description && `_${meta.description}_`,
    content.trim(),
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}

export function toJSON(slug: string, { meta, content }: Article) {
  const url = `${SITE_URL}/blogs/${slug}`;
  const { words, minutes } = articleStats(content);
  return {
    ...meta,
    slug,
    url,
    author: AUTHOR,
    words,
    readingMinutes: minutes,
    sections: extractHeadings(content).headings.map((heading) => ({
      number: heading.number,
      level: heading.level,
      title: heading.text,
      url: `${url}#${heading.id}`,
    })),
    markdown: content.trim(),
  };
}

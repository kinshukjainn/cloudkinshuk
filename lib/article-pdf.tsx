import path from "node:path";
import {
  Document,
  Font,
  Image,
  Link,
  Page,
  Text,
  View,
  renderToBuffer,
  type Styles,
} from "@react-pdf/renderer";
import type {
  Definition,
  FootnoteDefinition,
  Image as ImageNode,
  ImageReference,
  List,
  PhrasingContent,
  RootContent,
  Table,
} from "mdast";
import { Fragment, type ReactNode } from "react";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import sharp from "sharp";
import { unified } from "unified";
import {
  AUTHOR,
  SITE_URL,
  articleStats,
  extractHeadings,
  type Article,
  type Heading,
} from "@/lib/article";
import { readImage } from "@/lib/images";

/* Turns an article into a PDF for reading on paper: dark text on white, real
   selectable text, working links, and bookmarks for every section. */

/* ── FONTS ─────────────────────────────────────────────────
   Each character uses the first font in its list that has it, so Hindi, emoji
   and folder trees all print. */
const PROSE = ["Inter", "Plex Mono", "Devanagari", "Emoji"];
const CODE = ["Plex Mono", "Inter", "Devanagari", "Emoji"];

const fontFile = (pkg: string, name: string, style: string) =>
  path.join(
    process.cwd(),
    "node_modules/@expo-google-fonts",
    pkg,
    style,
    `${name}_${style}.ttf`,
  );

function register(family: string, pkg: string, name: string, italics: boolean) {
  const regular = fontFile(pkg, name, "400Regular");
  const bold = fontFile(pkg, name, "700Bold");
  const italic = italics ? fontFile(pkg, name, "400Regular_Italic") : regular;
  const both = italics ? fontFile(pkg, name, "700Bold_Italic") : bold;
  Font.register({
    family,
    fonts: [
      { src: regular, fontWeight: 400, fontStyle: "normal" },
      { src: bold, fontWeight: 700, fontStyle: "normal" },
      { src: italic, fontWeight: 400, fontStyle: "italic" },
      { src: both, fontWeight: 700, fontStyle: "italic" },
    ],
  });
}

register("Inter", "inter", "Inter", true);
register("Plex Mono", "ibm-plex-mono", "IBMPlexMono", true);
register("Devanagari", "noto-sans-devanagari", "NotoSansDevanagari", false);
register("Emoji", "noto-emoji", "NotoEmoji", false);

// Never hyphenate words, but let very long ones (links, hashes) wrap.
const letters = new Intl.Segmenter("en", { granularity: "grapheme" });
Font.registerHyphenationCallback((word) =>
  word.length <= 24
    ? [word]
    : Array.from(letters.segment(word), ({ segment }) => ({
        string: segment,
        hyphen: null,
      })),
);

type LoadedFont = { hasGlyphForCodePoint: (code: number) => boolean };

/** Returns a function that swaps characters no font can draw for a box. */
async function printable() {
  const fonts = await Promise.all(
    PROSE.map(async (fontFamily) => {
      const wanted = { fontFamily, fontWeight: 400, fontStyle: "normal" };
      await Font.load(wanted as Parameters<typeof Font.load>[0]);
      const font = Font.getFont(wanted as Parameters<typeof Font.getFont>[0]);
      return font?.data as unknown as LoadedFont | undefined;
    }),
  );
  return (text: string) =>
    text.replace(/[^\x20-\x7e\n]/gu, (char) => {
      const code = char.codePointAt(0)!;
      // Joiners and variation marks draw nothing themselves.
      if (code === 0x200d || (code >= 0xfe00 && code <= 0xfe0f)) return char;
      if (/\s/.test(char)) return " ";
      return fonts.some((font) => font?.hasGlyphForCodePoint(code))
        ? char
        : "□";
    });
}

/* ── STYLES ────────────────────────────────────────────── */
const MARGIN = 52;
const CONTENT_WIDTH = 595.28 - MARGIN * 2; // A4
const CODE_SIZE = 8.5;
const CODE_PADDING = 12;
const CODE_CHAR = CODE_SIZE * 0.6; // every Plex Mono letter is 0.6em wide
const CODE_COLUMNS = Math.floor((CONTENT_WIDTH - CODE_PADDING * 2) / CODE_CHAR);

const INK = "#1f2937";
const STRONG = "#0b1220";
const QUIET = "#5b6675";
const LINE = "#dfe4ea";
const SHADE = "#f3f5f8";
const GREEN = "#15803d";

const styles = {
  page: {
    paddingTop: 52,
    paddingBottom: 64,
    paddingHorizontal: MARGIN,
    fontFamily: PROSE,
    color: INK,
  },
  // The line height belongs here, not on the page: a page number that inherits
  // one makes the library fail on longer articles.
  body: { fontSize: 10.5, lineHeight: 1.6 },
  title: {
    fontSize: 23,
    lineHeight: 1.25,
    fontWeight: 700,
    color: STRONG,
  },
  lead: { marginTop: 10, fontSize: 12, color: QUIET },
  byline: {
    marginTop: 14,
    paddingBottom: 16,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: LINE,
    fontSize: 9,
    color: QUIET,
  },
  paragraph: { marginBottom: 9 },
  code: {
    marginTop: 4,
    marginBottom: 13,
    paddingVertical: 10,
    paddingHorizontal: CODE_PADDING,
    borderRadius: 10,
    backgroundColor: SHADE,
    fontFamily: CODE,
    fontSize: CODE_SIZE,
    lineHeight: 1.5,
    color: STRONG,
  },
  quote: {
    marginTop: 4,
    marginBottom: 13,
    paddingTop: 9,
    paddingHorizontal: 14,
    borderLeftWidth: 2,
    borderLeftColor: GREEN,
    backgroundColor: SHADE,
  },
  inlineCode: { fontFamily: CODE, fontSize: 9.5, color: STRONG },
  link: { color: GREEN, textDecoration: "underline" },
  footer: {
    position: "absolute",
    bottom: 30,
    left: MARGIN,
    right: MARGIN,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    fontSize: 8,
    color: QUIET,
  },
} satisfies Styles;

const HEADING_SIZES = [0, 18, 16, 13, 11.5, 11, 10.5];

/* ── IMAGES ────────────────────────────────────────────── */
type Picture = {
  data: Buffer;
  format: "png" | "jpg";
  width: number;
  height: number;
};

// Converts any picture (WebP, SVG, AVIF) to a format PDFs support.
async function loadPicture(url: string): Promise<Picture | null> {
  const source = await readImage(url);
  if (!source) return null;
  try {
    const { hasAlpha } = await sharp(source).metadata();
    const image = sharp(source)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true });
    const { data, info } = await (
      hasAlpha ? image.png() : image.jpeg({ quality: 85 })
    ).toBuffer({ resolveWithObject: true });
    const scale = Math.min(0.75, CONTENT_WIDTH / info.width, 520 / info.height);
    return {
      data,
      format: hasAlpha ? "png" : "jpg",
      width: info.width * scale,
      height: info.height * scale,
    };
  } catch {
    return null;
  }
}

/* ── MARKDOWN TO PDF ───────────────────────────────────── */
type AnyNode = RootContent | { type: "root"; children: RootContent[] };

function walk(node: AnyNode, visit: (node: AnyNode) => void) {
  visit(node);
  if ("children" in node)
    for (const child of node.children) walk(child as AnyNode, visit);
}

const plainText = (node: AnyNode): string => {
  if ("value" in node) return node.value;
  if ("children" in node)
    return node.children.map((child) => plainText(child as AnyNode)).join("");
  return "";
};

// Wraps long lines by hand, so code never runs off the page.
function codeLines(code: string) {
  return code
    .replace(/\t/g, "  ")
    .split("\n")
    .flatMap((line) => {
      const indent = Math.min(/^ */.exec(line)![0].length, CODE_COLUMNS / 2);
      const room = CODE_COLUMNS - indent;
      const chars = Array.from(line.slice(indent));
      const rows = [];
      for (let i = 0; i === 0 || i < chars.length; i += room)
        rows.push({ indent, text: chars.slice(i, i + room).join("") });
      return rows;
    });
}

export async function articlePdf(slug: string, { meta, content }: Article) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(content);
  const { byLine } = extractHeadings(content);
  const { words, minutes } = articleStats(content);
  const url = `${SITE_URL}/blogs/${slug}`;
  const clean = await printable();

  // Gather what other parts of the article point to.
  const definitions = new Map<string, Definition>();
  const footnotes = new Map<string, FootnoteDefinition>();
  const noteOrder: string[] = [];
  const pictureUrls = new Set<string>();
  walk(tree, (node) => {
    if (node.type === "definition") definitions.set(node.identifier, node);
    if (node.type === "footnoteDefinition")
      footnotes.set(node.identifier, node);
  });
  const pictureUrl = (node: ImageNode | ImageReference) =>
    node.type === "image" ? node.url : definitions.get(node.identifier)?.url;
  walk(tree, (node) => {
    if (
      node.type === "footnoteReference" &&
      !noteOrder.includes(node.identifier)
    )
      noteOrder.push(node.identifier);
    if (node.type === "image" || node.type === "imageReference") {
      const found = pictureUrl(node);
      if (found) pictureUrls.add(found);
    }
  });
  const pictures = new Map(
    await Promise.all(
      Array.from(
        pictureUrls,
        async (src) => [src, await loadPicture(src)] as const,
      ),
    ),
  );

  let chapterRef = 0;
  const absolute = (href: string) => {
    if (href.startsWith("#")) return href;
    try {
      return new URL(href, url).href;
    } catch {
      return url;
    }
  };

  function inline(nodes: PhrasingContent[]): ReactNode {
    return nodes.map((node, i) => {
      switch (node.type) {
        case "text":
          return clean(node.value.replace(/\s*\n\s*/g, " "));
        case "strong":
          return (
            <Text key={i} style={{ fontWeight: 700, color: STRONG }}>
              {inline(node.children)}
            </Text>
          );
        case "emphasis":
          return (
            <Text key={i} style={{ fontStyle: "italic" }}>
              {inline(node.children)}
            </Text>
          );
        case "delete":
          return (
            <Text key={i} style={{ textDecoration: "line-through" }}>
              {inline(node.children)}
            </Text>
          );
        case "inlineCode":
          return (
            <Text key={i} style={styles.inlineCode}>
              {clean(node.value)}
            </Text>
          );
        case "break":
          return "\n";
        case "link":
        case "linkReference": {
          const href =
            node.type === "link"
              ? node.url
              : definitions.get(node.identifier)?.url;
          if (!href)
            return <Fragment key={i}>{inline(node.children)}</Fragment>;
          return (
            <Link key={i} src={absolute(href)} style={styles.link}>
              {inline(node.children)}
            </Link>
          );
        }
        case "footnoteReference":
          return (
            <Text key={i} style={{ fontSize: 8, color: GREEN }}>
              {` [${noteOrder.indexOf(node.identifier) + 1}]`}
            </Text>
          );
        case "image":
        case "imageReference":
          return node.alt ? clean(`[Image: ${node.alt}]`) : "";
        case "html":
          if (/^<br\s*\/?>$/i.test(node.value)) return "\n";
          return node.value.startsWith("<!--") ? "" : clean(node.value);
        default:
          return "";
      }
    });
  }

  function picture(node: ImageNode | ImageReference, key: number) {
    const src = pictureUrl(node);
    const loaded = src ? pictures.get(src) : null;
    if (!loaded) {
      return (
        <Text key={key} style={[styles.paragraph, { color: QUIET }]}>
          {clean(`[Image: ${node.alt || "not available"}]`)}
        </Text>
      );
    }
    return (
      <View
        key={key}
        wrap={false}
        style={{ marginTop: 4, marginBottom: 13, alignItems: "center" }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image
          src={{ data: loaded.data, format: loaded.format }}
          style={{
            width: loaded.width,
            height: loaded.height,
            borderRadius: 8,
          }}
        />
      </View>
    );
  }

  // Pictures inside a paragraph get their own line between the text.
  function paragraph(nodes: PhrasingContent[], key: number, tight: boolean) {
    const parts: ReactNode[] = [];
    let run: PhrasingContent[] = [];
    const flush = () => {
      const hasText = run.some((node) => plainText(node as AnyNode).trim());
      if (hasText || run.some((node) => node.type === "footnoteReference")) {
        parts.push(
          <Text
            key={parts.length}
            style={tight ? { marginBottom: 3 } : styles.paragraph}
          >
            {inline(run)}
          </Text>,
        );
      }
      run = [];
    };
    for (const node of nodes) {
      if (node.type === "image" || node.type === "imageReference") {
        flush();
        parts.push(picture(node, parts.length));
      } else {
        run.push(node);
      }
    }
    flush();
    return <Fragment key={key}>{parts}</Fragment>;
  }

  function list(node: List, key: number, depth: number) {
    const start = node.start ?? 1;
    const lastNumber = String(start + node.children.length - 1);
    const gutter = node.ordered ? 10 + lastNumber.length * 6.5 : 14;
    return (
      <View
        key={key}
        style={{ marginBottom: depth ? 2 : 9, paddingLeft: depth ? 2 : 4 }}
      >
        {node.children.map((item, i) => (
          <View key={i} style={{ flexDirection: "row" }}>
            <View style={{ width: gutter, flexShrink: 0 }}>
              {typeof item.checked === "boolean" ? (
                <View
                  style={{
                    width: 8,
                    height: 8,
                    marginTop: 4.5,
                    borderRadius: 2,
                    borderWidth: 1,
                    borderColor: item.checked ? GREEN : QUIET,
                    backgroundColor: item.checked ? GREEN : "#ffffff",
                  }}
                />
              ) : (
                <Text style={{ color: GREEN }}>
                  {node.ordered ? `${start + i}.` : "•"}
                </Text>
              )}
            </View>
            <View style={{ flex: 1 }}>
              {blocks(item.children, true, depth + 1)}
            </View>
          </View>
        ))}
      </View>
    );
  }

  function table(node: Table, key: number) {
    const columns = node.children[0]?.children.length ?? 0;
    // Wider columns for longer text, within reason.
    const weights = Array.from({ length: columns }, (_, c) => {
      const lengths = node.children.map((row) =>
        row.children[c] ? plainText(row.children[c] as AnyNode).length : 0,
      );
      return Math.min(38, Math.max(9, ...lengths));
    });
    return (
      <View
        key={key}
        style={{
          marginTop: 4,
          marginBottom: 13,
          borderWidth: 1,
          borderColor: LINE,
          borderRadius: 8,
          fontSize: columns > 5 ? 8 : 9.5,
          lineHeight: 1.45,
        }}
      >
        {node.children.map((row, r) => (
          <View
            key={r}
            wrap={false}
            style={{
              flexDirection: "row",
              borderTopWidth: r ? 1 : 0,
              borderTopColor: LINE,
              backgroundColor: r ? "#ffffff" : SHADE,
              borderTopLeftRadius: r ? 0 : 8,
              borderTopRightRadius: r ? 0 : 8,
              borderBottomLeftRadius: r === node.children.length - 1 ? 8 : 0,
              borderBottomRightRadius: r === node.children.length - 1 ? 8 : 0,
            }}
          >
            {weights.map((weight, c) => (
              <Text
                key={c}
                style={{
                  flexGrow: weight,
                  flexShrink: 1,
                  flexBasis: 0,
                  paddingVertical: 6,
                  paddingHorizontal: 8,
                  textAlign: node.align?.[c] ?? "left",
                  fontWeight: r ? 400 : 700,
                  color: r ? INK : STRONG,
                }}
              >
                {row.children[c] ? inline(row.children[c].children) : ""}
              </Text>
            ))}
          </View>
        ))}
      </View>
    );
  }

  function heading(
    info: Heading | undefined,
    text: ReactNode,
    level: number,
    key: number,
  ) {
    // The sidebar outline in PDF readers. Views accept it, though the library's
    // types only mention it for pages.
    const nested = level > 2 && chapterRef > 0;
    if (info && level === 2) chapterRef++;
    const outline =
      info && level <= 3
        ? {
            bookmark: {
              title: clean(info.text),
              expanded: true,
              ref: level === 2 ? chapterRef : undefined,
              parent: nested ? chapterRef : undefined,
            },
          }
        : {};
    return (
      <View
        key={key}
        id={info?.id}
        {...outline}
        minPresenceAhead={60}
        style={{ marginTop: level <= 2 ? 16 : 10, marginBottom: 6 }}
      >
        <Text
          style={{
            fontSize: HEADING_SIZES[level],
            lineHeight: 1.35,
            fontWeight: 700,
            color: STRONG,
          }}
        >
          {info?.number && (
            <Text style={{ fontWeight: 400, color: GREEN }}>
              {`${info.number}  `}
            </Text>
          )}
          {text}
        </Text>
      </View>
    );
  }

  function blocks(nodes: RootContent[], tight = false, depth = 0): ReactNode {
    return nodes.map((node, i) => {
      switch (node.type) {
        case "heading":
          return heading(
            byLine.get(node.position?.start.line ?? -1),
            inline(node.children),
            node.depth,
            i,
          );
        case "paragraph":
          return paragraph(node.children, i, tight);
        case "code":
          return (
            <View key={i} style={styles.code}>
              {codeLines(node.value).map((line, n) => (
                <Text key={n} style={{ paddingLeft: line.indent * CODE_CHAR }}>
                  {clean(line.text) || " "}
                </Text>
              ))}
            </View>
          );
        case "list":
          return list(node, i, depth);
        case "blockquote":
          return (
            <View key={i} style={styles.quote}>
              {blocks(node.children, false, depth)}
            </View>
          );
        case "table":
          return table(node, i);
        case "thematicBreak":
          return (
            <View
              key={i}
              style={{
                marginVertical: 14,
                borderTopWidth: 1,
                borderTopColor: LINE,
              }}
            />
          );
        case "html":
          return node.value.startsWith("<!--") ? null : (
            <Text key={i} style={styles.paragraph}>
              {clean(node.value)}
            </Text>
          );
        default:
          return null;
      }
    });
  }

  const title = clean(meta.title ?? slug);
  return new Uint8Array(
    await renderToBuffer(
      <Document
        title={meta.title ?? slug}
        author={AUTHOR}
        subject={meta.description}
        language="en"
      >
        <Page size="A4" style={styles.page}>
          <View style={styles.body}>
            <Text style={styles.title}>{title}</Text>
            {meta.description && (
              <Text style={styles.lead}>{clean(meta.description)}</Text>
            )}
            <Text style={styles.byline}>
              {`${AUTHOR}, ${minutes} min read, ${words.toLocaleString("en")} words\n`}
              <Link src={url} style={styles.link}>
                {url.replace("https://", "")}
              </Link>
            </Text>

            {blocks(tree.children)}

            {noteOrder.length > 0 && (
              <View style={{ marginTop: 14, fontSize: 9 }}>
                {heading(undefined, "Footnotes", 3, 0)}
                {noteOrder.map((id, i) => (
                  <View key={id} style={{ flexDirection: "row" }}>
                    <Text
                      style={{ width: 22, color: GREEN }}
                    >{`[${i + 1}]`}</Text>
                    <View style={{ flex: 1 }}>
                      {blocks(footnotes.get(id)?.children ?? [], true)}
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          <View fixed style={styles.footer}>
            <Text style={{ flex: 1, maxLines: 1, textOverflow: "ellipsis" }}>
              {title}
            </Text>
            <Text
              render={({ pageNumber, totalPages }) =>
                `${pageNumber} of ${totalPages}`
              }
            />
          </View>
        </Page>
      </Document>,
    ),
  );
}

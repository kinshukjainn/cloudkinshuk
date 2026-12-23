import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.join(process.cwd(), "public");

/** Reads a picture from /public or the web. Returns null if it can't. */
export async function readImage(url: string): Promise<Buffer | null> {
  try {
    if (/^https?:/i.test(url)) {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
      return response.ok ? Buffer.from(await response.arrayBuffer()) : null;
    }
    const file = path.join(PUBLIC, decodeURIComponent(url.split(/[?#]/)[0]));
    return file.startsWith(PUBLIC + path.sep) ? await readFile(file) : null;
  } catch {
    return null;
  }
}

/** The size of a picture in /public, so the page can save its space. */
export async function imageSize(url: string) {
  if (!url.startsWith("/")) return null;
  try {
    const source = await readImage(url);
    if (!source) return null;
    const { width, height, orientation = 1 } = await sharp(source).metadata();
    // Phone photos are often stored sideways, with a note to rotate them.
    return orientation >= 5
      ? { width: height, height: width }
      : { width, height };
  } catch {
    return null;
  }
}

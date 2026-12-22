"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/* ---------- Lettering ---------- */

const NAME = "cloudkinshuk.in";

// A small cut of the home page lettering, on a 14-row grid. "X" is a lit pixel.
// Stems are 2 pixels wide and open ends keep the same angled cut.
const GLYPHS: Record<string, string[]> = {
  c: [
    ".XXXXXX",
    "XXXXXXX",
    "XX...XX",
    "XX...X.",
    "XX.....",
    "XX.....",
    "XX.....",
    "XX.....",
    "XX.....",
    "XX.....",
    "XX....X",
    "XX...XX",
    "XXXXXXX",
    ".XXXXX.",
  ],
  l: [
    ".X....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XX....",
    "XXXXXX",
    "XXXXX.",
  ],
  o: [
    ".XXXXX.",
    "XXXXXXX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XXXXXXX",
    ".XXXXX.",
  ],
  u: [
    ".X....X",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XXXXXXX",
    ".XXXXX.",
  ],
  d: [
    "XXXXX..",
    "XXXXXX.",
    "XX..XXX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX..XXX",
    "XXXXXX.",
    "XXXXX..",
  ],
  k: [
    ".X...XX",
    "XX...XX",
    "XX...XX",
    "XX..XXX",
    "XX..XX.",
    "XX.XXX.",
    "XXXXX..",
    "XXXXX..",
    "XX.XXX.",
    "XX..XX.",
    "XX..XXX",
    "XX...XX",
    "XX...XX",
    "X....X.",
  ],
  i: [
    ".X",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "XX",
    "X.",
  ],
  n: [
    ".XXXXX.",
    "XXXXXXX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "X....X.",
  ],
  s: [
    ".XXXXXX",
    "XXXXXXX",
    "XX...XX",
    "XX...X.",
    "XX.....",
    "XXXXXX.",
    ".XXXXXX",
    ".....XX",
    ".....XX",
    ".....XX",
    ".X...XX",
    "XX...XX",
    "XXXXXXX",
    "XXXXXX.",
  ],
  h: [
    ".X....X",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XXXXXXX",
    "XXXXXXX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "XX...XX",
    "X....X.",
  ],
  ".": [
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "..",
    "XX",
    "XX",
  ],
};

const ROWS = 14;
const GAP = 2;
const LETTERS = NAME.split("");

// Where each letter starts, and how wide the whole name is.
const STARTS: number[] = [];
let COLS = -GAP;
for (const letter of LETTERS) {
  STARTS.push(COLS + GAP);
  COLS += GAP + GLYPHS[letter][0].length;
}

// Colour bands, top to bottom. `to` is the row each band stops before. The last
// two are lighter than on the home page, to stay readable at this size.
const BANDS = [
  { to: 2, fill: "#f8fafc" },
  { to: 4, fill: "#dbeafe" },
  { to: 6, fill: "#a9cfff" },
  { to: 9, fill: "#51a2ff" },
  { to: 12, fill: "#3f7bc9" },
  { to: 14, fill: "#305790" },
];
const DOT = "#51a2ff";

function fillFor(letter: number, y: number) {
  if (LETTERS[letter] === ".") return DOT;
  return BANDS.find((band) => y < band.to)!.fill;
}

/* ---------- The loop ---------- */

// Same steps and timing as the name on the home page. Times in milliseconds.
const LOOP: { step: "form" | "hold" | "sweep" | "scatter"; ms: number }[] = [
  { step: "form", ms: 2300 }, // loose pixels slide in and build the name
  { step: "hold", ms: 1500 },
  { step: "sweep", ms: 1400 }, // letters scramble and settle, left to right
  { step: "hold", ms: 1500 },
  { step: "sweep", ms: 1400 },
  { step: "hold", ms: 1500 },
  { step: "scatter", ms: 1100 }, // the name breaks back into loose pixels
];

const TRAVEL_MS = 900; // how long one pixel takes to slide into place
const TICK_MS = 45; // time between scramble frames
const FRAMES = 9; // frames a scrambled letter takes to settle
const STAGGER = 1.3; // frames between letters in a sweep

const LOOSE = "#263c63"; // a pixel waiting for its turn
const WAKING = "#335a92"; // just setting off
const MOVING = "#4478c2"; // on its way

/* ---------- Size ---------- */

const MAX_CELL = 2.5; // largest size of one lettering pixel, in CSS pixels
const ROOM = 3; // lettering pixels of space around the name for loose ones

type Pixel = {
  letter: number;
  x: number; // home, inside the name
  y: number;
  fromX: number; // where it waits when loose
  fromY: number;
  loose: boolean; // visible while waiting, or only once it moves
  sidewaysFirst: boolean;
  delay: number; // 0 to 1
};

/* ---------- Animation ---------- */

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function scramble(rows: string[], strength: number) {
  return rows.map((row) =>
    Array.from(row, (cell) =>
      Math.random() < strength * 0.45 ? (cell === "X" ? "." : "X") : cell,
    ).join(""),
  );
}

function animate(
  slot: HTMLElement, // the space the header gives us
  box: HTMLElement, // the name itself
  canvas: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ratio = 0;
  let scale = 1; // one lettering pixel, in whole device pixels

  let step = 0;
  let elapsed = 0;
  let sinceTick = 0;

  // Per letter: scramble frames left, and what is currently drawn
  let frames = LETTERS.map(() => 0);
  let shown = LETTERS.map((l) => GLYPHS[l]);

  let hovered = -1;
  let dirty = true;

  const pixels: Pixel[] = LETTERS.flatMap((l, letter) =>
    GLYPHS[l].flatMap((row, y) =>
      Array.from(row).flatMap((mark, x) =>
        mark === "X"
          ? {
              letter,
              x: STARTS[letter] + x,
              y,
              fromX: 0,
              fromY: 0,
              loose: false,
              sidewaysFirst: true,
              delay: 0,
            }
          : [],
      ),
    ),
  );

  // Picks new waiting spots on an every-other-pixel grid.
  function scatterSpots() {
    const spots: { x: number; y: number }[] = [];
    for (let y = -ROOM; y < ROWS + ROOM; y += 2) {
      for (let x = -ROOM; x < COLS + ROOM; x += 2) spots.push({ x, y });
    }
    shuffle(spots);
    const visible = Math.floor(spots.length * 0.3);
    assignSpots(
      pixels.map((_, i) => ({
        ...spots[i % spots.length],
        loose: i < visible,
      })),
    );
  }

  // Pairs pixels with spots so each one travels a fair but not wild distance.
  function assignSpots(spots: { x: number; y: number; loose: boolean }[]) {
    spots.sort((a, b) => a.x - b.x);
    const order = pixels
      .map((pixel) => ({ pixel, key: pixel.x + (Math.random() - 0.5) * 28 }))
      .sort((a, b) => a.key - b.key);
    order.forEach(({ pixel }, i) => {
      pixel.fromX = spots[i].x;
      pixel.fromY = spots[i].y;
      pixel.loose = spots[i].loose;
      pixel.sidewaysFirst = Math.random() < 0.5;
      pixel.delay = clamp((pixel.x / COLS) * 0.6 + Math.random() * 0.4);
    });
  }

  // Picks the largest whole-device-pixel size that fits, so every square is
  // the same size and stays sharp on any screen.
  function layout() {
    ratio = window.devicePixelRatio || 1;
    const fits = Math.floor((slot.clientWidth * ratio) / COLS);
    scale = Math.max(1, Math.min(fits, Math.floor(MAX_CELL * ratio)));

    const cell = scale / ratio;
    box.style.width = `${COLS * cell}px`;
    box.style.height = `${ROWS * cell}px`;

    canvas.width = (COLS + ROOM * 2) * scale;
    canvas.height = (ROWS + ROOM * 2) * scale;
    canvas.style.width = `${canvas.width / ratio}px`;
    canvas.style.height = `${canvas.height / ratio}px`;
    canvas.style.left = canvas.style.top = `${-ROOM * cell}px`;
    dirty = true;
  }

  function square(x: number, y: number, fill: string) {
    ctx!.fillStyle = fill;
    ctx!.fillRect(
      Math.round((x + ROOM) * scale),
      Math.round((y + ROOM) * scale),
      scale,
      scale,
    );
  }

  const inFlight = () =>
    !still.matches &&
    (LOOP[step].step === "form" || LOOP[step].step === "scatter");

  // 0 is loose, 1 is home.
  function progress(pixel: Pixel) {
    const { step: name, ms } = LOOP[step];
    if (name === "form") {
      return clamp((elapsed - pixel.delay * (ms - TRAVEL_MS)) / TRAVEL_MS);
    }
    const travel = TRAVEL_MS * 0.7;
    return 1 - clamp((elapsed - pixel.delay * (ms - travel)) / travel);
  }

  function drawPixel(pixel: Pixel, t: number) {
    if (t === 1) {
      square(pixel.x, pixel.y, fillFor(pixel.letter, pixel.y));
      return;
    }
    if (t === 0) {
      if (pixel.loose) square(pixel.fromX, pixel.fromY, LOOSE);
      return;
    }

    // Slide along one axis, turn the corner, then slide along the other.
    const dx = pixel.x - pixel.fromX;
    const dy = pixel.y - pixel.fromY;
    const travelled = ease(t) * (Math.abs(dx) + Math.abs(dy));
    const first = pixel.sidewaysFirst ? Math.abs(dx) : Math.abs(dy);
    const a = Math.min(travelled, first);
    const b = Math.max(0, travelled - first);
    square(
      pixel.fromX + Math.sign(dx) * (pixel.sidewaysFirst ? a : b),
      pixel.fromY + Math.sign(dy) * (pixel.sidewaysFirst ? b : a),
      t < 0.15 ? LOOSE : t < 0.3 ? WAKING : MOVING,
    );
  }

  function draw() {
    ctx!.clearRect(0, 0, canvas.width, canvas.height);

    if (inFlight()) {
      // Settled pixels first, so the ones in flight pass in front.
      const flying: [Pixel, number][] = [];
      for (const pixel of pixels) {
        const t = progress(pixel);
        if (t === 1) drawPixel(pixel, t);
        else flying.push([pixel, t]);
      }
      flying.forEach(([pixel, t]) => drawPixel(pixel, t));
      return;
    }

    shown.forEach((rows, i) => {
      rows.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (row[x] === "X") square(STARTS[i] + x, y, fillFor(i, y));
        }
      });
    });
  }

  // Scrambled letters move on slower ticks than the pixels.
  function tick() {
    frames = frames.map((n) => Math.max(0, n - 1));
    shown = LETTERS.map((l, i) =>
      frames[i] > 0 && frames[i] <= FRAMES
        ? scramble(GLYPHS[l], frames[i] / FRAMES)
        : GLYPHS[l],
    );
    dirty = true;
  }

  function enter(next: number) {
    step = next;
    elapsed = 0;
    const name = LOOP[step].step;
    if (name === "sweep") {
      frames = LETTERS.map((_, i) => FRAMES + 1 + i * STAGGER);
    }
    if (name === "scatter") {
      frames = LETTERS.map(() => 0);
      scatterSpots();
    }
    if (name === "form") {
      // Same loose pixels, new destinations, so it never plays in reverse.
      assignSpots(
        pixels.map((p) => ({ x: p.fromX, y: p.fromY, loose: p.loose })),
      );
    }
  }

  let raf = 0;
  let last = 0;

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    // Capped, so coming back to the tab resumes instead of skipping ahead.
    const delta = Math.min(50, now - last);
    last = now;

    if (ratio !== (window.devicePixelRatio || 1)) layout();

    if (!still.matches) {
      elapsed += delta;
      if (elapsed >= LOOP[step].ms) enter((step + 1) % LOOP.length);
      if (inFlight()) dirty = true;

      sinceTick += delta;
      if (sinceTick >= TICK_MS) {
        sinceTick %= TICK_MS;
        if (frames.some((n) => n > 0)) tick();
      }
    }

    if (dirty) {
      dirty = false;
      draw();
    }
  }

  function play() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  // Scramble the letter under the pointer.
  function onPointer(event: PointerEvent) {
    const x =
      ((event.clientX - box.getBoundingClientRect().left) * ratio) / scale;
    const i = STARTS.findLastIndex((start) => x >= start);
    if (i !== hovered && i >= 0 && !still.matches) frames[i] = FRAMES + 1;
    hovered = i;
  }
  function onLeave() {
    hovered = -1;
  }
  function onMotionChange() {
    frames = LETTERS.map(() => 0);
    shown = LETTERS.map((l) => GLYPHS[l]);
    dirty = true;
  }

  scatterSpots();
  layout();

  const resize = new ResizeObserver(layout);
  resize.observe(slot);

  // Runs only while the header is on screen.
  const visible = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? play() : pause(),
  );
  visible.observe(box);

  box.addEventListener("pointermove", onPointer);
  box.addEventListener("pointerleave", onLeave);
  still.addEventListener("change", onMotionChange);

  return () => {
    pause();
    resize.disconnect();
    visible.disconnect();
    box.removeEventListener("pointermove", onPointer);
    box.removeEventListener("pointerleave", onLeave);
    still.removeEventListener("change", onMotionChange);
  };
}

/* ---------- Component ---------- */

// The site name as a home link. It fills the space left beside the navigation,
// up to MAX_CELL, and never pushes anything else around.
export default function PixelBrand({
  current = false,
  className = "",
}: {
  current?: boolean; // true on the home page
  className?: string;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => animate(slot.current!, box.current!, canvas.current!), []);

  return (
    <div ref={slot} className="min-w-[7.5rem] flex-1">
      <Link
        href="/"
        aria-label={`${NAME}, home`}
        aria-current={current ? "page" : undefined}
        className={`inline-flex min-h-11 max-w-full items-center align-top ${className}`}
      >
        <span ref={box} className="relative block">
          <canvas
            ref={canvas}
            aria-hidden="true"
            className="pointer-events-none absolute max-w-none"
          />
          <span className="hidden font-semibold text-white noscript:inline">
            {NAME}
          </span>
        </span>
      </Link>
    </div>
  );
}

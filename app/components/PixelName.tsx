"use client";

import { useEffect, useRef } from "react";

/* ---------- Lettering ---------- */

// Drawn by hand on a 20-row grid. "X" is a lit pixel.
// Stems are 3 pixels wide and every open end is cut at the same angle.
const GLYPHS: Record<string, string[]> = {
  K: [
    "..X.....XX",
    ".XX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX...XXXX",
    "XXX...XXX.",
    "XXX..XXXX.",
    "XXXXXXXX..",
    "XXXXXXX...",
    "XXXXXXX...",
    "XXXXXXXX..",
    "XXX..XXXX.",
    "XXX...XXX.",
    "XXX...XXXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XX.....XX.",
    "X......X..",
  ],
  I: [
    "..X",
    ".XX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XXX",
    "XX.",
    "X..",
  ],
  N: [
    "..XXXXXX..",
    ".XXXXXXXX.",
    "XXXXXXXXXX",
    "XXXX..XXXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XX.....XX.",
    "X......X..",
  ],
  S: [
    "..XXXXXXXX",
    ".XXXXXXXXX",
    "XXXXXXXXXX",
    "XXX....XXX",
    "XXX....XX.",
    "XXX....X..",
    "XXX.......",
    "XXXX......",
    "XXXXXXXX..",
    ".XXXXXXXX.",
    "..XXXXXXXX",
    "......XXXX",
    ".......XXX",
    ".......XXX",
    "..X....XXX",
    ".XX....XXX",
    "XXX....XXX",
    "XXXXXXXXXX",
    "XXXXXXXXX.",
    "XXXXXXXX..",
  ],
  H: [
    "..X......X",
    ".XX.....XX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXXXXXXXXX",
    "XXXXXXXXXX",
    "XXXXXXXXXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XX.....XX.",
    "X......X..",
  ],
  U: [
    "..X......X",
    ".XX.....XX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXXX..XXXX",
    "XXXXXXXXXX",
    ".XXXXXXXX.",
    "..XXXXXX..",
  ],
  J: [
    ".........X",
    "........XX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    ".......XXX",
    "..X....XXX",
    ".XX....XXX",
    "XXX....XXX",
    "XXXX..XXXX",
    "XXXXXXXXXX",
    ".XXXXXXXX.",
    "..XXXXXX..",
  ],
  // The counter of the A is a keyhole.
  A: [
    "..XXXXXX..",
    ".XXXXXXXX.",
    "XXXXXXXXXX",
    "XXXXXXXXXX",
    "XXXX..XXXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXXX..XXXX",
    "XXXX..XXXX",
    "XXXX..XXXX",
    "XXX....XXX",
    "XXXXXXXXXX",
    "XXXXXXXXXX",
    "XXXXXXXXXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XXX....XXX",
    "XX.....XX.",
    "X......X..",
  ],
};

const ROWS = 20;

// Colour bands, top to bottom. `to` is the row each band stops before.
const BANDS = [
  { from: 0, to: 3, fill: "#45e515" },
  { from: 3, to: 6, fill: "#eaece3" },
  { from: 6, to: 9, fill: "#e90c6b" },
  { from: 9, to: 13, fill: "#51a2ff" },
  { from: 13, to: 17, fill: "#34609f" },
  { from: 17, to: 20, fill: "#24395f" },
];

/* ---------- Name and digest ---------- */

const NAME = "Kinshuk Jain";
const LETTERS = NAME.toUpperCase().replaceAll(" ", "").split("");

// Each word as a list of positions in LETTERS: [[0, 1, ...], [7, 8, ...]]
const WORDS = NAME.split(" ").map((word, w, all) => {
  const offset = all.slice(0, w).join("").length;
  return Array.from(word, (_, i) => offset + i);
});

// SHA-256 of NAME. Check it with: printf 'Kinshuk Jain' | shasum -a 256
// If you change NAME, change this too.
const DIGEST =
  "089abc31f9a407a5109762adf104a51aa22be39409b06aa6aa0b9c3200b8c0f6";

/* ---------- The loop ---------- */

// Plays top to bottom, then starts again. Times are in milliseconds.
// Add, remove or reorder steps to change the rhythm.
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
const STAGGER = 2; // frames between letters in a sweep

const LOOSE = "#263c63"; // a pixel waiting for its turn
const WAKING = "#335a92"; // just setting off
const MOVING = "#4478c2"; // on its way
const BIT_ON = "#3c69ad";
const BIT_OFF = "#17223a";

/* ---------- Layout, measured in pixels of the lettering ---------- */

const LETTER_GAP = 2;
const WORD_GAP = 6;
const LINE_GAP = 4;
const DIGEST_GAP = 3;
const SIDE = 4; // room for loose pixels left and right of the name
const ABOVE = 8; // and above it

const WIDE_COLS = 120; // the whole name on one line

type Pixel = {
  letter: number;
  x: number; // home, inside the name
  y: number;
  fill: string;
  fromX: number; // where it waits when loose
  fromY: number;
  loose: boolean; // visible while waiting, or only once it moves
  sidewaysFirst: boolean;
  delay: number; // 0 to 1
};

function bandFill(y: number) {
  return BANDS.find((band) => y < band.to)!.fill;
}

function placeLetters(wide: boolean) {
  const origins: { x: number; y: number; width: number }[] = [];
  let x = 0;
  let y = 0;
  for (const word of WORDS) {
    for (const i of word) {
      const width = GLYPHS[LETTERS[i]][0].length;
      origins[i] = { x, y, width };
      x += width + LETTER_GAP;
    }
    if (wide) {
      x += WORD_GAP - LETTER_GAP;
    } else {
      x = 0;
      y += ROWS + LINE_GAP;
    }
  }
  return origins;
}

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/* ---------- Scrambling and hashing ---------- */

function scramble(rows: string[], strength: number) {
  return rows.map((row) =>
    Array.from(row, (cell) =>
      Math.random() < strength * 0.45 ? (cell === "X" ? "." : "X") : cell,
    ).join(""),
  );
}

async function sha256(text: string) {
  const bytes = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

// NAME with a random letter in place of each one that is not settled.
function tamper(settled: boolean[]) {
  let i = 0;
  return Array.from(NAME, (char) => {
    if (char === " ") return char;
    return settled[i++]
      ? char
      : String.fromCharCode(97 + Math.floor(Math.random() * 26));
  }).join("");
}

function toBits(hex: string) {
  return Array.from(hex, (h) =>
    parseInt(h, 16).toString(2).padStart(4, "0"),
  ).join("");
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------- Animation ---------- */

function animate(box: HTMLElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Set by layout()
  let cell = 6; // one lettering pixel, in CSS pixels
  let scale = 6; // the same, in device pixels
  let ratio = 0;
  let cols = WIDE_COLS;
  let wide = true;
  let nameRows = ROWS;
  let origins = placeLetters(true);
  let pixels: Pixel[] = [];

  // Where we are in the loop
  let step = 0;
  let elapsed = 0;
  let sinceTick = 0;

  // Per letter: scramble frames left, and what is currently drawn
  let frames = LETTERS.map(() => 0);
  let shown = LETTERS.map((l) => GLYPHS[l]);

  let bits = toBits(DIGEST);
  let whole = false; // every letter settled at the last tick
  let request = 0;
  let hovered = -1;
  let dirty = true;

  // Picks new waiting spots on an every-other-pixel grid.
  function scatterSpots() {
    const spots: { x: number; y: number }[] = [];
    for (let y = -ABOVE; y < nameRows + 1; y += 2) {
      for (let x = -SIDE; x < cols + SIDE; x += 2) spots.push({ x, y });
    }
    shuffle(spots);
    const visible = Math.floor(spots.length * 0.3);
    const picked = pixels.map((_, i) => ({
      ...spots[i % spots.length],
      loose: i < visible,
    }));
    assignSpots(picked);
  }

  // Pairs pixels with spots so each one travels a fair but not wild distance.
  function assignSpots(spots: { x: number; y: number; loose: boolean }[]) {
    spots.sort((a, b) => a.x - b.x);
    const order = pixels
      .map((pixel) => ({ pixel, key: pixel.x + (Math.random() - 0.5) * 36 }))
      .sort((a, b) => a.key - b.key);
    order.forEach(({ pixel }, i) => {
      pixel.fromX = spots[i].x;
      pixel.fromY = spots[i].y;
      pixel.loose = spots[i].loose;
      pixel.sidewaysFirst = Math.random() < 0.5;
      pixel.delay = clamp((pixel.x / cols) * 0.6 + Math.random() * 0.4);
    });
  }

  function layout() {
    ratio = window.devicePixelRatio || 1;
    cell = parseFloat(getComputedStyle(box).getPropertyValue("--cell"));
    scale = cell * ratio;

    const width = box.getBoundingClientRect().width;
    wide = width >= WIDE_COLS * cell;
    cols = wide ? WIDE_COLS : Math.floor(width / cell);
    nameRows = wide ? ROWS : WORDS.length * (ROWS + LINE_GAP) - LINE_GAP;
    origins = placeLetters(wide);

    const canvasCols = cols + SIDE * 2;
    const canvasRows = ABOVE + nameRows + DIGEST_GAP + (wide ? 8 : 16);
    canvas.width = Math.round(canvasCols * scale);
    canvas.height = Math.round(canvasRows * scale);
    canvas.style.width = `${canvas.width / ratio}px`;
    canvas.style.height = `${canvas.height / ratio}px`;
    canvas.style.left = `${-SIDE * cell}px`;
    canvas.style.top = `${-ABOVE * cell}px`;

    pixels = LETTERS.flatMap((l, letter) =>
      GLYPHS[l].flatMap((row, y) =>
        Array.from(row).flatMap((mark, x) =>
          mark === "X"
            ? {
                letter,
                x: origins[letter].x + x,
                y: origins[letter].y + y,
                fill: bandFill(y),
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
    scatterSpots();
    dirty = true;
  }

  // Rounding both edges keeps neighbours touching at any zoom level.
  function square(x: number, y: number, fill: string) {
    const left = Math.round((x + SIDE) * scale);
    const top = Math.round((y + ABOVE) * scale);
    const right = Math.round((x + SIDE + 1) * scale);
    const bottom = Math.round((y + ABOVE + 1) * scale);
    ctx!.fillStyle = fill;
    ctx!.fillRect(left, top, right - left, bottom - top);
  }

  // 0 is loose, 1 is home.
  function progress(pixel: Pixel) {
    const { step: name, ms } = LOOP[step];
    if (still.matches) return 1;
    if (name === "form") {
      return clamp((elapsed - pixel.delay * (ms - TRAVEL_MS)) / TRAVEL_MS);
    }
    if (name === "scatter") {
      const travel = TRAVEL_MS * 0.7;
      return 1 - clamp((elapsed - pixel.delay * (ms - travel)) / travel);
    }
    return 1;
  }

  function drawPixel(pixel: Pixel) {
    const t = progress(pixel);
    if (t === 1) return square(pixel.x, pixel.y, pixel.fill);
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
    const x = pixel.fromX + Math.sign(dx) * (pixel.sidewaysFirst ? a : b);
    const y = pixel.fromY + Math.sign(dy) * (pixel.sidewaysFirst ? b : a);
    square(x, y, t < 0.15 ? LOOSE : t < 0.3 ? WAKING : MOVING);
  }

  function draw() {
    ctx!.clearRect(0, 0, canvas.width, canvas.height);

    // The name
    const name = LOOP[step].step;
    if (!still.matches && (name === "form" || name === "scatter")) {
      // Settled pixels first, so the ones in flight pass in front.
      const flying: Pixel[] = [];
      for (const pixel of pixels) {
        if (progress(pixel) === 1) drawPixel(pixel);
        else flying.push(pixel);
      }
      flying.forEach(drawPixel);
    } else {
      shown.forEach((rows, i) => {
        rows.forEach((row, y) => {
          for (let x = 0; x < row.length; x++) {
            if (row[x] === "X") {
              square(origins[i].x + x, origins[i].y + y, bandFill(y));
            }
          }
        });
      });
    }

    // The digest: a lit square is a 1, a dim one is a 0.
    const height = wide ? 8 : 16;
    const left = wide ? -SIDE : 0;
    const top = nameRows + DIGEST_GAP;
    for (let i = 0; i < bits.length; i++) {
      // Two halves of 4 rows by 32, side by side or stacked.
      const half = Math.floor(i / 128);
      const col = (i % 32) + (wide ? half * 32 : 0);
      const row = Math.floor((i % 128) / 32) + (wide ? 0 : half * 4);
      ctx!.globalAlpha = clamp(1 - ((row * 2 + 0.5) / height - 0.2) / 0.8);
      square(left + col * 2, top + row * 2, bits[i] === "1" ? BIT_ON : BIT_OFF);
    }
    ctx!.globalAlpha = 1;
  }

  // Which letters are whole right now.
  function settledLetters() {
    const settled = frames.map((n) => n === 0 || n > FRAMES);
    const name = LOOP[step].step;
    if (name === "form" || name === "scatter") {
      for (const pixel of pixels) {
        if (progress(pixel) < 1) settled[pixel.letter] = false;
      }
    }
    return settled;
  }

  // Scrambled letters and the digest move on slower ticks than the pixels.
  function tick() {
    frames = frames.map((n) => Math.max(0, n - 1));
    shown = LETTERS.map((l, i) =>
      frames[i] > 0 && frames[i] <= FRAMES
        ? scramble(GLYPHS[l], frames[i] / FRAMES)
        : GLYPHS[l],
    );

    const id = ++request;
    const settled = settledLetters();
    whole = settled.every(Boolean);
    if (whole) {
      bits = toBits(DIGEST);
    } else if (window.crypto?.subtle) {
      // crypto.subtle only exists on https and localhost.
      sha256(tamper(settled)).then((hex) => {
        if (id !== request) return;
        bits = toBits(hex);
        dirty = true;
      });
    }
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

      const name = LOOP[step].step;
      const flying = name === "form" || name === "scatter";
      if (flying) dirty = true;

      sinceTick += delta;
      if (sinceTick >= TICK_MS) {
        sinceTick %= TICK_MS;
        if (flying || !whole || frames.some((n) => n > 0)) tick();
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
    const rect = box.getBoundingClientRect();
    const x = (event.clientX - rect.left) / cell;
    const y = (event.clientY - rect.top) / cell;
    const i = origins.findIndex(
      (o) => x >= o.x && x < o.x + o.width && y >= o.y && y < o.y + ROWS,
    );
    if (i !== hovered && i >= 0 && !still.matches) frames[i] = FRAMES + 1;
    hovered = i;
  }
  function onLeave() {
    hovered = -1;
  }
  function onMotionChange() {
    frames = LETTERS.map(() => 0);
    shown = LETTERS.map((l) => GLYPHS[l]);
    bits = toBits(DIGEST);
    request++;
    dirty = true;
  }

  const resize = new ResizeObserver(layout);
  resize.observe(box);

  // Runs only while the name is on screen.
  const visible = new IntersectionObserver(([entry]) =>
    entry.isIntersecting ? play() : pause(),
  );
  visible.observe(box);

  box.addEventListener("pointermove", onPointer);
  box.addEventListener("pointerdown", onPointer);
  box.addEventListener("pointerleave", onLeave);
  still.addEventListener("change", onMotionChange);

  return () => {
    pause();
    request++;
    resize.disconnect();
    visible.disconnect();
    box.removeEventListener("pointermove", onPointer);
    box.removeEventListener("pointerdown", onPointer);
    box.removeEventListener("pointerleave", onLeave);
    still.removeEventListener("change", onMotionChange);
  };
}

/* ---------- Component ---------- */

export default function PixelName({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => animate(box.current!, canvas.current!), []);

  // --cell is the size of one pixel. The heights hold the space open before
  // the canvas draws: 63 rows with the name on two lines, 31 on one.
  return (
    <div className={`@container ${className}`}>
      <div
        ref={box}
        className="relative h-[calc(63*var(--cell))] [--cell:3px] @min-[300px]:[--cell:4px] @min-[375px]:[--cell:5px] @min-[450px]:[--cell:6px] @min-[720px]:h-[calc(31*var(--cell))] @min-[840px]:[--cell:7px] @min-[960px]:[--cell:8px]"
      >
        <h1 className="sr-only noscript:not-sr-only noscript:text-5xl noscript:font-semibold noscript:text-white">
          {NAME}
        </h1>
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
        />
        <div
          aria-hidden="true"
          title={`SHA-256 of "${NAME}"`}
          className="absolute inset-x-0 bottom-0 h-[calc(16*var(--cell))] @min-[720px]:h-[calc(8*var(--cell))]"
        />
      </div>
    </div>
  );
}

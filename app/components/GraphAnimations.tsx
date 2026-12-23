/* Builds the GitHub graph the way PixelName builds the name: loose pixels slide
   along one axis, turn a corner, and lock into place. The empty days stay put
   and only the days with contributions fly, so the year fills itself in. */

/* ---------- The loop ---------- */

// Plays top to bottom, then starts again. Times are in milliseconds.
// Add, remove or reorder steps to change the rhythm. For a graph that builds
// once and then stays, keep only the first two lines.
const LOOP: { step: "form" | "hold" | "sweep" | "scatter"; ms: number }[] = [
  { step: "form", ms: 2300 }, // loose pixels slide in and fill the year
  { step: "hold", ms: 6000 },
  { step: "sweep", ms: 1400 }, // weeks scramble and settle, left to right
  { step: "hold", ms: 6000 },
  { step: "sweep", ms: 1400 },
  { step: "hold", ms: 6000 },
  { step: "scatter", ms: 1100 }, // the year breaks back into loose pixels
];

const TRAVEL_MS = 900; // how long one pixel takes to slide into place
const SETTLE_MS = 420; // how long one week scrambles during a sweep
const TICK_MS = 45; // time between scramble frames

const TOUCH_HOLD_MS = 8000; // stay still this long after a tap
const LEAVE_HOLD_MS = 1500; // and this long after the mouse leaves

/* ---------- Colours ---------- */

// The same five shades as LEVEL_COLORS on the page.
const LEVELS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const LOOSE = "#17512f"; // a pixel waiting for its turn
const WAKING = "#1c7a3e"; // just setting off
const MOVING = "#2ea043"; // on its way

type Pixel = {
  slot: number; // which day it belongs to
  week: number; // 0 to 1, left to right
  x: number; // home, in the graph
  y: number;
  fromX: number; // where it waits when loose
  fromY: number;
  loose: boolean; // visible while waiting, or only once it moves
  sidewaysFirst: boolean;
  delay: number; // 0 to 1
};

type Spot = { x: number; y: number; loose: boolean };

function shuffle<T>(list: T[]) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export type GraphAnimation = {
  /** Gives the graph its days (levels 0 to 4), or null while they load. */
  show: (levels: number[] | null) => void;
  stop: () => void;
};

/**
 * Draws on `canvas`, which covers `panel`. Every day of the year inside `grid`
 * is an element with a `data-slot` number, and those elements set the layout.
 * Returns null if the browser can't draw, so the page can show its own colours.
 */
export function animateGraph(
  panel: HTMLElement,
  grid: HTMLElement,
  canvas: HTMLCanvasElement,
): GraphAnimation | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const rounded = "roundRect" in ctx; // missing in older browsers
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Set by layout()
  let ratio = 0;
  let width = 0;
  let height = 0;
  let size = 0; // one day, in CSS pixels, with its gap
  let slots: { x: number; y: number; week: number }[] = [];
  let spots: Spot[] = [];

  // Set by show()
  let levels: number[] | null = null;
  let pixels: Pixel[] = [];

  // Where we are in the loop
  let step = 0;
  let elapsed = 0;
  let sinceTick = 0;
  let noise: number[] = [];
  let started = false; // waits until the graph is properly on screen
  let dirty = true;

  /* ---------- Layout ---------- */

  function layout() {
    ratio = window.devicePixelRatio || 1;
    width = panel.clientWidth;
    height = panel.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    const box = panel.getBoundingClientRect();
    const left = box.left + panel.clientLeft;
    const top = box.top + panel.clientTop;
    slots = [];
    for (const element of grid.querySelectorAll<HTMLElement>("[data-slot]")) {
      const cell = element.getBoundingClientRect();
      size = cell.width;
      slots[Number(element.dataset.slot)] = {
        x: cell.left - left,
        y: cell.top - top,
        week: clamp((cell.left - left) / width),
      };
    }
    findSpots();
    placePixels();
  }

  // Waiting places on an every-other-day grid in and around the graph. They stop
  // above the caption, where they could pass for part of the colour key.
  function findSpots() {
    spots = [];
    if (!slots.length || !size) return;
    const startX = slots[0].x % (size * 2);
    const startY = slots[0].y % (size * 2);
    const bottom = Math.max(...slots.map((slot) => slot.y)) + size + 14;
    for (let y = startY; y + size <= bottom; y += size * 2)
      for (let x = startX; x + size <= width - 2; x += size * 2)
        if (x >= 2 && y >= 2) spots.push({ x, y, loose: false });
    shuffle(spots);
    const visible = Math.floor(spots.length * 0.35);
    spots.forEach((spot, i) => (spot.loose = i < visible));
  }

  function placePixels() {
    pixels = (levels ?? []).flatMap((level, slot) =>
      level > 0 && slots[slot]
        ? {
            slot,
            ...slots[slot],
            fromX: 0,
            fromY: 0,
            loose: false,
            sidewaysFirst: true,
            delay: 0,
          }
        : [],
    );
    scatterSpots();
    dirty = true;
  }

  function scatterSpots() {
    if (!spots.length) return;
    assignSpots(
      pixels.map((_, i) => ({
        ...spots[i % spots.length],
        loose: i < spots.length && spots[i].loose,
      })),
    );
  }

  // Pairs pixels with spots so each one travels a fair but not wild distance.
  function assignSpots(waiting: Spot[]) {
    waiting.sort((a, b) => a.x - b.x);
    const order = pixels
      .map((pixel) => ({
        pixel,
        key: pixel.x + (Math.random() - 0.5) * width * 0.3,
      }))
      .sort((a, b) => a.key - b.key);
    order.forEach(({ pixel }, i) => {
      pixel.fromX = waiting[i].x;
      pixel.fromY = waiting[i].y;
      pixel.loose = waiting[i].loose;
      pixel.sidewaysFirst = Math.random() < 0.5;
      pixel.delay = clamp(pixel.week * 0.6 + Math.random() * 0.4);
    });
  }

  /* ---------- Drawing ---------- */

  // Matches the page's own squares: a 1px gap all round and soft corners.
  function square(x: number, y: number, fill: string, still = true) {
    const snap = (n: number) => (still ? Math.round(n * ratio) / ratio : n);
    const left = snap(x + 1);
    const top = snap(y + 1);
    const side = snap(x + size - 1) - left;
    ctx!.fillStyle = fill;
    ctx!.beginPath();
    if (rounded) ctx!.roundRect(left, top, side, side, side * 0.25);
    else ctx!.rect(left, top, side, side);
    ctx!.fill();
  }

  // 0 is loose, 1 is home.
  function progress(pixel: Pixel) {
    const { step: name, ms } = LOOP[step];
    if (calm.matches) return 1;
    if (name === "form")
      return clamp((elapsed - pixel.delay * (ms - TRAVEL_MS)) / TRAVEL_MS);
    if (name === "scatter") {
      const travel = TRAVEL_MS * 0.7;
      return 1 - clamp((elapsed - pixel.delay * (ms - travel)) / travel);
    }
    return 1;
  }

  // During a sweep, a week shows random shades until the wave has passed it.
  function shade(pixel: Pixel) {
    const level = levels![pixel.slot];
    const { step: name, ms } = LOOP[step];
    if (name !== "sweep" || calm.matches) return LEVELS[level];
    const since = elapsed - pixel.week * (ms - SETTLE_MS);
    if (since < 0 || since > SETTLE_MS) return LEVELS[level];
    const roll = noise[pixel.slot] ?? 1;
    const strength = 0.75 * (1 - since / SETTLE_MS);
    return roll < strength
      ? LEVELS[Math.floor((roll / strength) * LEVELS.length)]
      : LEVELS[level];
  }

  function drawFlying(pixel: Pixel, t: number) {
    // Slide along one axis, turn the corner, then slide along the other.
    const dx = pixel.x - pixel.fromX;
    const dy = pixel.y - pixel.fromY;
    const travelled = ease(t) * (Math.abs(dx) + Math.abs(dy));
    const first = pixel.sidewaysFirst ? Math.abs(dx) : Math.abs(dy);
    const a = Math.min(travelled, first);
    const b = Math.max(0, travelled - first);
    const x = pixel.fromX + Math.sign(dx) * (pixel.sidewaysFirst ? a : b);
    const y = pixel.fromY + Math.sign(dy) * (pixel.sidewaysFirst ? b : a);
    square(x, y, t < 0.15 ? LOOSE : t < 0.3 ? WAKING : MOVING, false);
  }

  function draw() {
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx!.clearRect(0, 0, width, height);

    // Every day of the year, with days still to come drawn fainter.
    slots.forEach(({ x, y }, slot) => {
      ctx!.globalAlpha = levels && slot < levels.length ? 1 : 0.4;
      square(x, y, LEVELS[0]);
    });
    ctx!.globalAlpha = 1;

    // Nothing to build yet: loose pixels wait, and a few of them glimmer.
    if (!levels) {
      if (calm.matches) return;
      spots.forEach((spot, i) => {
        if (spot.loose)
          square(spot.x, spot.y, noise[i] < 0.12 ? WAKING : LOOSE);
      });
      return;
    }

    // Settled pixels first, so the ones in flight pass in front.
    const flying: [Pixel, number][] = [];
    for (const pixel of pixels) {
      const t = progress(pixel);
      if (t === 1) square(pixel.x, pixel.y, shade(pixel));
      else if (t > 0) flying.push([pixel, t]);
      else if (pixel.loose) square(pixel.fromX, pixel.fromY, LOOSE);
    }
    for (const [pixel, t] of flying) drawFlying(pixel, t);
  }

  /* ---------- Reading the graph ---------- */

  // While someone points at the graph, taps it or moves through it with the
  // keyboard, it finishes building and stays still so it can be read.
  let hovering = false;
  let focused = false;
  let heldUntil = 0;
  let lastX = NaN;
  let lastY = NaN;

  function onPointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") {
      heldUntil = performance.now() + TOUCH_HOLD_MS;
      return;
    }
    // Scrolling the graph under a resting mouse doesn't count as pointing.
    const moved = event.clientX !== lastX || event.clientY !== lastY;
    if (event.type === "pointerdown" || (moved && !Number.isNaN(lastX)))
      hovering = true;
    lastX = event.clientX;
    lastY = event.clientY;
  }
  function onLeave(event: PointerEvent) {
    if (hovering && event.pointerType === "mouse")
      heldUntil = performance.now() + LEAVE_HOLD_MS;
    hovering = false;
    lastX = NaN;
  }
  function onFocus(event: FocusEvent) {
    focused = (event.target as Element).matches(":focus-visible");
  }
  function onBlur() {
    focused = false;
  }

  function pace(now: number) {
    const reading = hovering || focused || now < heldUntil;
    const name = LOOP[step].step;
    if (!reading) return 1;
    if (name === "hold") return 0;
    return name === "scatter" ? -5 : 3; // fly back home, or finish sooner
  }

  /* ---------- Running ---------- */

  function enter(next: number) {
    step = (next + LOOP.length) % LOOP.length;
    elapsed = 0;
    dirty = true;
    const name = LOOP[step].step;
    if (name === "scatter") {
      findSpots();
      scatterSpots();
    }
    // Same loose pixels, new destinations, so it never plays in reverse.
    if (name === "form")
      assignSpots(
        pixels.map((p) => ({ x: p.fromX, y: p.fromY, loose: p.loose })),
      );
  }

  let raf = 0;
  let last = 0;

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    // Capped, so coming back to the tab resumes instead of skipping ahead.
    const delta = Math.min(50, now - last);
    last = now;

    if (ratio !== (window.devicePixelRatio || 1)) layout();

    if (!calm.matches) {
      sinceTick += delta;
      const name = LOOP[step].step;
      const waiting = !levels;
      if (sinceTick >= (waiting ? TICK_MS * 4 : TICK_MS)) {
        sinceTick = 0;
        if (waiting || name === "sweep") {
          noise = Array.from({ length: 400 }, Math.random);
          dirty = true;
        }
      }
      if (levels && started && pixels.length) {
        // A loop that ends on "hold" stays there.
        const finished = step === LOOP.length - 1 && name === "hold";
        if (!finished) elapsed += delta * pace(now);
        if (elapsed < 0) enter(step - 1);
        else if (elapsed >= LOOP[step].ms) enter(step + 1);
        if (LOOP[step].step !== "hold") dirty = true;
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

  function onMotionChange() {
    dirty = true;
  }

  const resize = new ResizeObserver(layout);
  resize.observe(panel);

  // Runs only on screen, and starts once a good part of it can be seen.
  const visible = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.4) started = true;
      if (entry.isIntersecting) play();
      else pause();
    },
    { threshold: [0, 0.4] },
  );
  visible.observe(panel);

  panel.addEventListener("pointermove", onPointer);
  panel.addEventListener("pointerdown", onPointer);
  panel.addEventListener("pointerleave", onLeave);
  grid.addEventListener("focusin", onFocus);
  grid.addEventListener("focusout", onBlur);
  calm.addEventListener("change", onMotionChange);

  return {
    show(next) {
      // A refresh often brings the same numbers. Leave the graph alone then.
      if (next && levels && next.join() === levels.join()) return;
      const first = !levels;
      levels = next;
      layout();
      if (first) {
        step = 0;
        elapsed = 0;
      }
    },
    stop() {
      pause();
      resize.disconnect();
      visible.disconnect();
      panel.removeEventListener("pointermove", onPointer);
      panel.removeEventListener("pointerdown", onPointer);
      panel.removeEventListener("pointerleave", onLeave);
      grid.removeEventListener("focusin", onFocus);
      grid.removeEventListener("focusout", onBlur);
      calm.removeEventListener("change", onMotionChange);
    },
  };
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

/* ── YOUR MUSIC ────────────────────────────────────────────
   Put the audio files in public/music, then list them here in the order they
   should play. "src" is the path without "public". MP3 works in every browser.
   The previous and next buttons appear once there are two songs. */
const TRACKS: { title: string; artist?: string; src: string }[] = [
  {
    title: "Smack That : Akon",
    artist: "Akon/Eminem",
    src: "/music/akonmusic.mp3",
  },
  // { title: "Song two", artist: "Artist name", src: "/music/song-2.mp3" },
];

/* ── STYLES ────────────────────────────────────────────────
   Dark glass tinted with the site's gray-800, lit with the #7ee787 accent. */
const BUTTON =
  "flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition duration-200 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7ee787]";
const SKIP = `${BUTTON} w-11 text-[#d5dce4] hover:text-white`;

// Goes slightly past its target and settles back, like a drop of liquid.
const SPRING = "cubic-bezier(0.3, 1.45, 0.5, 1)";

const CSS = `
.music-glass {
  --blur: blur(4px) saturate(180%);
  background:
    linear-gradient(160deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.03) 45%, rgb(255 255 255 / 0.08)),
    rgb(30 41 57 / 0.5);
  -webkit-backdrop-filter: var(--blur);
  backdrop-filter: var(--blur);
  box-shadow:
    inset 0 1px 1px rgb(255 255 255 / 0.35),
    inset 0 -1px 1px rgb(255 255 255 / 0.14),
    inset 0 0 14px rgb(255 255 255 / 0.07),
    0 10px 30px rgb(0 0 0 / 0.45);
  transition: width 420ms ${SPRING}, background-color 300ms;
}
/* More blur and tint behind the text, so it reads over anything. */
.music-glass[data-open] {
  --blur: blur(12px) saturate(180%);
  background-color: rgb(30 41 57 / 0.74);
}
.music-glass[data-lens] { backdrop-filter: var(--blur) url(#music-lens); }
.music-glass[data-lens][data-open] { backdrop-filter: var(--blur) url(#music-lens-open); }

/* A green light inside the glass and a bright spot on its rim, both under the pointer. */
.music-glass::before, .music-glass::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
}
.music-glass::before {
  z-index: -1; opacity: 0; transition: opacity 300ms;
  background: radial-gradient(7rem circle at var(--x, 30%) var(--y, 0%), rgb(126 231 135 / 0.3), transparent);
}
.music-glass::after {
  padding: 1px;
  background: radial-gradient(6rem circle at var(--x, 20%) var(--y, 0%), rgb(255 255 255 / 0.85), rgb(255 255 255 / 0.16));
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
.music-glass[data-playing]::before { opacity: 0.6; }
.music-glass:hover::before { opacity: 1; }

.music-details {
  display: grid; grid-template-rows: 0fr; opacity: 0;
  transition: grid-template-rows 320ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 160ms;
}
[data-open] > .music-details { grid-template-rows: 1fr; opacity: 1; transition-delay: 0ms, 90ms; }

.music-level { clip-path: inset(75% 0 0); }
.music-level[data-playing] { animation: music-level 1s step-end infinite; }
@keyframes music-level {
  0%   { clip-path: inset(50% 0 0); }
  20%  { clip-path: inset(0 0 0); }
  40%  { clip-path: inset(25% 0 0); }
  60%  { clip-path: inset(75% 0 0); }
  80%  { clip-path: inset(25% 0 0); }
}

.music-seek { appearance: none; background: transparent; }
.music-seek::-webkit-slider-runnable-track {
  height: 4px; border-radius: 4px;
  background: linear-gradient(to right, #7ee787 var(--done), rgb(255 255 255 / 0.22) var(--done));
}
.music-seek::-moz-range-track { height: 4px; border-radius: 4px; background: rgb(255 255 255 / 0.22); }
.music-seek::-moz-range-progress { height: 4px; border-radius: 4px; background: #7ee787; }
.music-seek::-webkit-slider-thumb {
  appearance: none; width: 20px; height: 12px; margin-top: -4px;
  border-radius: 12px; background: #f3f6f9; box-shadow: 0 1px 4px rgb(0 0 0 / 0.4);
}
.music-seek::-moz-range-thumb {
  width: 20px; height: 12px; border: 0;
  border-radius: 12px; background: #f3f6f9; box-shadow: 0 1px 4px rgb(0 0 0 / 0.4);
}

@media (prefers-reduced-motion: reduce) {
  .music-glass, .music-glass::before, .music-details { transition: none; }
  .music-level[data-playing] { animation: none; }
}
@media (prefers-reduced-transparency: reduce) {
  .music-glass, .music-glass[data-open] { background: #1e2939; backdrop-filter: none; }
}`;

/* ── SMALL PARTS ───────────────────────────────────────── */
const ICONS = {
  play: "M8 5.2v13.6a.6.6 0 0 0 .9.5l11-6.8a.6.6 0 0 0 0-1l-11-6.8a.6.6 0 0 0-.9.5z",
  pause: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z",
  previous: "M6 6h2.2v12H6zM18.5 6.6v10.8L9.6 12z",
  next: "M15.8 6H18v12h-2.2zM5.5 6.6v10.8l8.9-5.4z",
  up: "M6.7 15.7 12 10.4l5.3 5.3 1.4-1.4L12 7.6l-6.7 6.7z",
} as const;

function Icon({
  name,
  className = "size-5",
}: {
  name: keyof typeof ICONS;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// The level meter is built from the same squares as the GitHub calendar.
const SQUARES = ["#7ee787", "#39d353", "#26a641", "#006d32"];
const COLUMNS = ["1.1s", "0.8s", "1.3s", "0.95s"];

function Meter({ playing }: { playing: boolean }) {
  const column = (colors: string[]) =>
    colors.map((color, i) => (
      <span
        key={i}
        className="block size-[5px] rounded-[28%]"
        style={{ background: color }}
      />
    ));
  return (
    <span aria-hidden="true" className="flex gap-0.5">
      {COLUMNS.map((duration, i) => (
        <span key={i} className="relative">
          <span className="grid gap-0.5">
            {column(SQUARES.map(() => "rgb(13 17 23 / 0.6)"))}
          </span>
          <span
            className="music-level absolute inset-0 grid gap-0.5"
            data-playing={playing || undefined}
            style={{
              animationDuration: duration,
              animationDelay: `${i * -0.37}s`,
            }}
          >
            {column(SQUARES)}
          </span>
        </span>
      ))}
    </span>
  );
}

/* The bend at the edges of the glass. Red says how far to shift the page behind
   it sideways and green how far up or down; the flat middle leaves it alone.
   Only Chrome, Edge and other Chromium browsers can do this. The rest show the
   same glass without the bend. */
function Lens({
  id,
  width,
  height,
}: {
  id: string;
  width: number;
  height: number;
}) {
  const edge = 9;
  const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
    <linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
    <rect width="100%" height="100%" fill="url(#x)"/>
    <rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="${edge}" y="${edge}" width="${width - 2 * edge}" height="${height - 2 * edge}" rx="18" fill="#808000" style="filter:blur(5px)"/>
  </svg>`;
  return (
    <filter
      id={id}
      x="0"
      y="0"
      width={width}
      height={height}
      filterUnits="userSpaceOnUse"
      colorInterpolationFilters="sRGB"
    >
      <feImage
        href={`data:image/svg+xml,${encodeURIComponent(map)}`}
        width={width}
        height={height}
        preserveAspectRatio="none"
        result="map"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="map"
        scale="-44"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  );
}

const never = () => () => {};
const useLens = () =>
  useSyncExternalStore(
    never,
    () => "userAgentData" in navigator,
    () => false,
  );

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/* ── PLAYER ────────────────────────────────────────────── */
export default function Musiclayover() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const boxRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const lens = useLens();

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");

  // Close on a click or tap anywhere else, or on Escape. The music carries on.
  useEffect(() => {
    if (!open) return;
    const listening = new AbortController();
    const options = { signal: listening.signal, capture: true };
    let from: PointerEvent | null = null;

    const down = (event: PointerEvent) => {
      const inside = boxRef.current?.contains(event.target as Node);
      from = inside ? null : event;
    };
    // Scrolling the page with a finger isn't a tap, so it leaves the player open.
    const up = (event: PointerEvent) => {
      if (!from) return;
      const moved = Math.hypot(
        event.clientX - from.clientX,
        event.clientY - from.clientY,
      );
      if (moved < 10) setOpen(false);
      from = null;
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (boxRef.current?.contains(document.activeElement))
        toggleRef.current?.focus();
      setOpen(false);
    };
    // A click inside an embed, like the Spotify player, only shows up as the
    // page losing focus to it.
    const blur = () => {
      if (document.activeElement instanceof HTMLIFrameElement) setOpen(false);
    };

    document.addEventListener("pointerdown", down, options);
    document.addEventListener("pointerup", up, options);
    document.addEventListener("keydown", key, options);
    window.addEventListener("blur", blur, options);
    return () => listening.abort();
  }, [open]);

  const track = TRACKS[index];
  if (!track) return null;

  const progress = duration ? Math.min(1, time / duration) : 0;

  function play() {
    // A missing file is reported by the audio element's own error event.
    audioRef.current?.play().catch(() => {});
  }

  function toggle() {
    if (playing) return audioRef.current?.pause();
    if (failed) {
      setFailed(false);
      audioRef.current?.load();
    }
    play();
  }

  function goTo(next: number) {
    // The new file has to be on the page before it can be played.
    flushSync(() => {
      setIndex((next + TRACKS.length) % TRACKS.length);
      setFailed(false);
      setTime(0);
    });
    play();
  }

  function previous() {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) audio.currentTime = 0;
    else goTo(index - 1);
  }

  function seek(seconds: number) {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  }

  // Drag the player and it settles in the nearest bottom corner, so it can be
  // moved off anything it covers.
  function startDrag(event: React.PointerEvent) {
    const box = boxRef.current;
    const onSlider = (event.target as HTMLElement).closest("input");
    dragged.current = false;
    if (!box || onSlider || event.button !== 0) return;
    const { pointerId, clientX, clientY } = event;

    // Listening on the window keeps hold of the player during a fast flick.
    const listening = new AbortController();
    const { signal } = listening;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - clientX;
      const dy = e.clientY - clientY;
      if (Math.hypot(dx, dy) > 8) dragged.current = true;
      if (dragged.current)
        box.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
    };

    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      listening.abort();
      if (!dragged.current) return;
      const from = box.getBoundingClientRect();
      const middle = from.left + from.width / 2;
      box.style.transform = "";
      flushSync(() =>
        setSide(middle < window.innerWidth / 2 ? "left" : "right"),
      );
      // Once the click that follows has been ignored, buttons work again.
      setTimeout(() => (dragged.current = false));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const to = box.getBoundingClientRect();
      const dx = middle - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      box.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(1.06)` },
          { transform: "none" },
        ],
        { duration: 480, easing: "cubic-bezier(0.3, 1.2, 0.5, 1)" },
      );
    };

    window.addEventListener("pointermove", move, { signal });
    window.addEventListener("pointerup", end, { signal });
    window.addEventListener("pointercancel", end, { signal });
  }

  function moveLight(event: React.PointerEvent) {
    const box = boxRef.current;
    if (!box) return;
    const { left, top } = box.getBoundingClientRect();
    box.style.setProperty("--x", `${event.clientX - left}px`);
    box.style.setProperty("--y", `${event.clientY - top}px`);
  }

  return (
    <section
      ref={boxRef}
      aria-label="Music player"
      data-open={open || undefined}
      data-playing={playing || undefined}
      data-lens={lens || undefined}
      onPointerDown={startDrag}
      onPointerMove={moveLight}
      onClickCapture={(event) => {
        // Letting go after a drag shouldn't press the button underneath.
        if (dragged.current) event.stopPropagation();
      }}
      className={`music-glass fixed bottom-[max(1rem,env(safe-area-inset-bottom))] z-[999] musicfont touch-none select-none overflow-hidden rounded-[1.75rem] text-[#d5dce4] sm:bottom-6 print:hidden ${
        side === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"
      } ${open ? "w-[min(18rem,calc(100vw-2rem))]" : "w-27"}`}
    >
      <style>{CSS}</style>
      {lens && (
        <svg aria-hidden="true" className="absolute size-0">
          <Lens id="music-lens" width={108} height={44} />
          <Lens id="music-lens-open" width={288} height={148} />
        </svg>
      )}
      <audio
        ref={audioRef}
        src={track.src}
        // Nothing is downloaded until a visitor opens the player or presses play.
        preload={open ? "metadata" : "none"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setDuration(0)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onDurationChange={(event) => {
          const length = event.currentTarget.duration;
          setDuration(Number.isFinite(length) ? length : 0);
        }}
        onEnded={() => goTo(index + 1)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
          setOpen(true);
        }}
      />

      {/* Title and seek bar, shown when the player is open */}
      <div id="music-details" inert={!open} className="music-details">
        <div className="min-h-0 overflow-hidden">
          <div className="w-[min(18rem,calc(100vw-2rem))] px-4.5 pt-4">
            <p
              title={track.title}
              className="truncate text-[15px] font-semibold leading-5 text-white"
            >
              {track.title}
            </p>
            <p
              role="status"
              className={`min-h-5 truncate text-[13px] leading-5 ${failed ? "text-[#f0c95c]" : "text-[#c3ccd7]"}`}
            >
              {failed ? "This song couldn't be played." : track.artist}
            </p>
            <input
              type="range"
              aria-label="Seek"
              aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              min={0}
              max={duration || 1}
              step="any"
              value={Math.min(time, duration || 1)}
              disabled={!duration}
              onChange={(event) => seek(Number(event.target.value))}
              style={{ "--done": `${progress * 100}%` } as React.CSSProperties}
              className="music-seek mt-1 block h-6 w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-[#7ee787] disabled:cursor-default"
            />
            <p className="flex justify-between text-[12px] leading-4 tabular-nums text-[#c3ccd7]">
              <span>{clock(time)}</span>
              <span>{duration ? clock(duration) : "-:--"}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Always visible */}
      <div
        className={`flex items-center justify-between transition-[padding] duration-200 motion-reduce:transition-none ${
          side === "left" ? "flex-row-reverse" : ""
        } ${open ? "px-1 pb-1" : ""}`}
      >
        <div className="flex">
          {open && TRACKS.length > 1 && (
            <button
              type="button"
              aria-label="Previous song"
              onClick={previous}
              className={SKIP}
            >
              <Icon name="previous" />
            </button>
          )}
          <button
            type="button"
            aria-label={playing ? "Pause music" : "Play music"}
            onClick={toggle}
            className={`${BUTTON} group relative w-11`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 44 44"
              fill="none"
              strokeWidth="2"
              className="absolute inset-0 -rotate-90"
            >
              <circle cx="22" cy="22" r="19" className="stroke-white/20" />
              <circle
                cx="22"
                cy="22"
                r="19"
                pathLength={1}
                stroke="#7ee787"
                strokeDasharray={`${progress} 1`}
              />
            </svg>
            <span className="grid size-8 place-items-center rounded-full bg-[#7ee787] text-[#0b0e14] shadow-[inset_0_1px_1px_rgb(255_255_255/0.7),inset_0_-3px_6px_rgb(0_109_50/0.35),0_0_14px_rgb(126_231_135/0.35)] transition-colors group-hover:bg-[#a5f3b0]">
              <Icon name={playing ? "pause" : "play"} className="size-4" />
            </span>
          </button>
          {open && TRACKS.length > 1 && (
            <button
              type="button"
              aria-label="Next song"
              onClick={() => goTo(index + 1)}
              className={SKIP}
            >
              <Icon name="next" />
            </button>
          )}
        </div>
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Hide song details" : "Show song details"}
          aria-expanded={open}
          aria-controls="music-details"
          onClick={() => setOpen(!open)}
          className={`${BUTTON} gap-1 px-2 text-[#c3ccd7] hover:text-white`}
        >
          <Meter playing={playing} />
          <Icon
            name="up"
            className={`size-3.5 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </section>
  );
}

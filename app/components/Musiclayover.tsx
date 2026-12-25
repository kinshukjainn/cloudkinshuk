"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/* ── YOUR MUSIC ────────────────────────────────────────────
   Put the audio files in public/music, then list them here in the order they
   should play. "src" is the path without "public". MP3 works in every browser.
   The previous and next buttons appear once there are two songs. */
type Track = { title: string; artist?: string; src: string };
const TRACKS: Track[] = [
  { title: "Cloudkinshuk", artist: "Akon", src: "/music/akonmusic.mp3" },
  // { title: "Song two", artist: "Artist name", src: "/music/song-2.mp3" },
];

/* ── STYLES ────────────────────────────────────────────────
   Same colors as the rest of the site: gray-800 panel, #7ee787 accent. */
const BUTTON =
  "flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition duration-150 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7ee787]";
const SKIP = `${BUTTON} w-11 text-[#b6c0cc] hover:text-[#f3f6f9]`;

const CSS = `
.music-player { --mono: var(--font-jetbrains-mono), ui-monospace, Menlo, Consolas, monospace; }
/* Types the command out when the player opens and whenever it changes. */
.music-typed { display: inline-block; overflow: hidden; white-space: pre; vertical-align: bottom; max-width: calc(100% - 1.5ch); }
[data-open] .music-typed { animation: music-type 450ms steps(var(--letters)); }
@keyframes music-type { from { width: 0; } to { width: calc(var(--letters) * 1ch); } }
.music-cursor { display: inline-block; width: 1ch; height: 1.2em; vertical-align: text-bottom; background: #7ee787; animation: music-blink 1.1s step-end infinite; }
@keyframes music-blink { 50% { opacity: 0; } }
/* --beat follows the bass, from 0 to 1. */
.music-button {
  scale: calc(1 + var(--beat, 0) * 0.1);
  box-shadow: 0 0 calc(var(--beat, 0) * 16px) rgb(126 231 135 / 0.55);
}
/* The seek handle is a text caret. */
.music-seek { appearance: none; background: transparent; }
.music-seek::-webkit-slider-runnable-track { height: 16px; background: transparent; }
.music-seek::-moz-range-track { height: 16px; background: transparent; }
.music-seek::-webkit-slider-thumb { appearance: none; width: 2px; height: 16px; background: #f3f6f9; border-radius: 1px; }
.music-seek::-moz-range-thumb { width: 2px; height: 16px; background: #f3f6f9; border: 0; border-radius: 1px; }
@media (prefers-reduced-motion: reduce) {
  [data-open] .music-typed, .music-cursor { animation: none; }
  .music-button { scale: 1; box-shadow: none; }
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

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/* ── READING THE SONG ──────────────────────────────────────
   A second copy of the song is decoded in the background, so the bars can show
   what is really playing. The sound itself never passes through this code, which
   means it can't cause glitches or stop the music when a phone locks. */
const RATE = 12_000; // Samples a second. Enough for the bars, light on memory.
const WINDOW = 1024;
const COLUMNS = 36;

type Song = {
  src: string;
  samples: Float32Array;
  /** The loudest the bars get, in decibels, so quiet songs still fill them. */
  top: number;
  /** How loud each part of the song is, from 0 to 3. */
  parts: number[];
};

/** How strong each pitch is at one moment, low to high, in decibels. */
function listen(samples: Float32Array, time: number, columns = COLUMNS) {
  const re = new Float32Array(WINDOW);
  const im = new Float32Array(WINDOW);
  const start = Math.round(time * RATE) - WINDOW / 2;
  for (let i = 0, j = 0; i < WINDOW; i++) {
    const fade = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / WINDOW);
    re[j] = (samples[start + i] ?? 0) * fade;
    let bit = WINDOW >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
  }
  // A fast Fourier transform.
  for (let size = 2; size <= WINDOW; size *= 2) {
    const angle = (-2 * Math.PI) / size;
    for (let k = 0; k < size / 2; k++) {
      const cos = Math.cos(angle * k);
      const sin = Math.sin(angle * k);
      for (let a = k; a < WINDOW; a += size) {
        const b = a + size / 2;
        const x = re[b] * cos - im[b] * sin;
        const y = re[b] * sin + im[b] * cos;
        re[b] = re[a] - x;
        im[b] = im[a] - y;
        re[a] += x;
        im[a] += y;
      }
    }
  }
  // Each column covers the same musical distance, from 45 Hz to 5.5 kHz.
  const bin = (column: number) =>
    (45 * (5500 / 45) ** (column / columns) * WINDOW) / RATE;
  return Array.from({ length: columns }, (_, column) => {
    let power = 1e-9;
    const last = Math.max(bin(column) + 1, bin(column + 1));
    for (let i = Math.floor(bin(column)); i < last; i++)
      power = Math.max(power, re[i] ** 2 + im[i] ** 2);
    // High notes carry less energy, so lift them to match what we hear.
    return 10 * Math.log10(power) + (column / columns) * 20;
  });
}

async function readSong(src: string, signal: AbortSignal): Promise<Song> {
  const response = await fetch(src, { signal, cache: "force-cache" });
  if (!response.ok) throw new Error("not found");
  const decoder = new OfflineAudioContext(1, 1, RATE);
  const audio = await decoder.decodeAudioData(await response.arrayBuffer());
  const samples = audio.getChannelData(0).slice();

  let top = -Infinity;
  for (let i = 1; i < 60; i++)
    top = Math.max(top, ...listen(samples, (audio.duration * i) / 60));

  const size = Math.floor(samples.length / COLUMNS);
  const loudness = Array.from({ length: COLUMNS }, (_, part) => {
    let sum = 0;
    for (let i = part * size; i < (part + 1) * size; i++)
      sum += samples[i] ** 2;
    return Math.sqrt(sum / size);
  });
  const low = Math.min(...loudness);
  const range = Math.max(...loudness) - low || 1;
  const parts = loudness.map((n) => Math.round(((n - low) / range) * 3));
  return { src, samples, top, parts };
}

/** Something to show for the moment before the song has been read. */
const pretend = (time: number, columns: number) =>
  Array.from({ length: columns }, (_, i) => {
    const wave = Math.sin(time * 5 + i * 0.6) * Math.sin(time * 2.3 - i * 0.35);
    return 0.4 + 0.3 * wave;
  });

/* ── ANIMATION ─────────────────────────────────────────────
   Bars made of the same squares as the GitHub calendar, dark to bright. */
const SQUARES = ["#006d32", "#26a641", "#39d353", "#7ee787"];
const CELL = 5;
const STEP = 7;

// What the squares spell while the music is paused.
const PAUSED = [
  "...##......##...##......",
  "..##.......##....##.....",
  ".##.......##......##....",
  "##........##.......##...",
  ".##......##.......##....",
  "..##.....##......##.....",
  "...##...##......##..####",
];

function Bars({
  columns,
  rows,
  playing,
  running,
  song,
  audioRef,
  beatRef,
}: {
  columns: number;
  rows: number;
  playing: boolean;
  /** False when nobody can see the bars, so they cost nothing. */
  running: boolean;
  song: Song | null;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  /** Told how strong the bass is, as --beat. */
  beatRef?: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const memory = useRef({ heights: [0], caps: [0], glow: [0] });
  const width = columns * STEP - (STEP - CELL);
  const height = rows * STEP - (STEP - CELL);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen || !running) return;
    const scale = Math.max(2, Math.ceil(window.devicePixelRatio));
    canvas.width = width * scale;
    canvas.height = height * scale;
    pen.scale(scale, scale);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { heights, caps, glow } = memory.current;
    const wide = columns > 24;
    const indent = Math.floor((columns - PAUSED[0].length) / 2);
    // What each square looks like now, so only the ones that change are redrawn.
    const shown: number[] = [];
    let frame = 0;
    let settled = 0;

    const draw = (now: number) => {
      const time = audioRef.current?.currentTime ?? 0;
      const levels = !playing
        ? null
        : song
          ? listen(song.samples, time, columns).map(
              (db) => 1 - (song.top - db) / 38,
            )
          : pretend(calm ? 1 : time, columns);
      const blink = !calm && now % 1100 > 550;
      let moving = false;

      for (let x = 0; x < columns; x++) {
        const target = Math.min(1, Math.max(0, levels?.[x] ?? 0)) * rows;
        const before = heights[x] ?? 0;
        heights[x] =
          before + (target - before) * (target > before ? 0.6 : 0.16);
        caps[x] = Math.max(heights[x], (caps[x] ?? 0) - 0.07);
        const tall = Math.max(playing ? 1 : 0, Math.round(heights[x]));
        const cap = Math.round(caps[x]);

        for (let y = 0; y < rows; y++) {
          const up = rows - 1 - y;
          let lit = up < tall;
          if (!playing) {
            const mark = PAUSED[y]?.[x - indent] === "#";
            const cursor = x - indent > 19;
            lit ||= wide ? mark && !(cursor && blink) : up === 0;
          }
          const isCap = wide && playing && up === cap && cap > tall;
          const i = y * columns + x;
          const from = glow[i] ?? 0;
          const to = lit ? 1 : isCap ? 0.9 : 0;
          glow[i] = calm ? to : from + (to - from) * (to > from ? 0.5 : 0.2);
          if (Math.abs(to - glow[i]) > 0.01) moving = true;

          const shade = !playing && wide ? 3 : Math.floor((up / rows) * 4);
          const look = Math.round(glow[i] * 24) * 10 + (isCap ? 9 : shade);
          if (shown[i] === look) continue;
          shown[i] = look;

          const left = x * STEP;
          const topEdge = y * STEP;
          const shape = (color: string) => {
            pen.fillStyle = color;
            pen.beginPath();
            pen.roundRect(left, topEdge, CELL, CELL, 1.4);
            pen.fill();
          };
          pen.clearRect(left, topEdge, STEP, STEP);
          shape("#161b22");
          pen.globalAlpha = glow[i];
          shape(isCap ? "#f3f6f9" : SQUARES[shade]);
          pen.globalAlpha = 1;
        }
      }
      const bass = playing && !calm ? (heights[0] + heights[1]) / 2 / rows : 0;
      beatRef?.current?.style.setProperty("--beat", (bass ** 2).toFixed(3));

      // The small bars rest once they've settled. The big ones keep a cursor.
      settled = moving ? 0 : settled + 1;
      if (!calm && (playing || wide || settled < 10))
        frame = requestAnimationFrame(draw);
    };
    draw(0);
    return () => cancelAnimationFrame(frame);
  }, [columns, rows, width, height, playing, running, song, audioRef, beatRef]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" style={{ width, height }} />
  );
}

/** One line of code, with its line number. */
function CodeLine({
  n,
  name,
  value,
}: {
  n: number;
  name: string;
  value: string;
}) {
  return (
    <p className="flex text-[13px] leading-5">
      <span aria-hidden="true" className="w-5 shrink-0 text-[#97a3b2]/60">
        {n}
      </span>
      <span className="shrink-0 whitespace-pre text-blue-400">
        {name.padEnd(6)}
        <span className="text-[#97a3b2]"> = </span>
      </span>
      <span title={value} className="truncate text-[#7ee787]">
        &quot;{value}&quot;
      </span>
    </p>
  );
}

/* ── PLAYER ────────────────────────────────────────────── */
export default function Musiclayover() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const boxRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");

  const [read, setRead] = useState<Song | null>(null);

  const track = TRACKS[index] as Track | undefined;
  const src = track?.src;
  const song = read && read.src === src ? read : null;
  const wanted = (playing || time > 0) && !song;

  // Read the song once someone presses play, unless they're saving data.
  useEffect(() => {
    if (!src || !wanted) return;
    const { connection } = navigator as { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const request = new AbortController();
    readSong(src, request.signal)
      .then((song) => {
        if (!request.signal.aborted) setRead(song);
      })
      .catch(() => {
        // The bars keep their simple movement. Playback isn't affected.
      });
    return () => request.abort();
  }, [src, wanted]);

  // Close on a touch or click anywhere else, or on Escape. The music carries on.
  useEffect(() => {
    if (!open) return;
    const listening = new AbortController();
    const options = { signal: listening.signal, capture: true };

    const touch = (event: PointerEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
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

    document.addEventListener("pointerdown", touch, options);
    document.addEventListener("keydown", key, options);
    window.addEventListener("blur", blur, options);
    return () => listening.abort();
  }, [open]);

  if (!track) return null;

  const progress = duration ? Math.min(1, time / duration) : 0;
  const fileName = track.src.split("/").pop() ?? "";
  const command = failed
    ? `error: can't play ${fileName}`
    : `${playing ? "play" : time > 0 ? "pause" : "load"} ${fileName}`;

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
    const busy = (event.target as HTMLElement).closest("input");
    dragged.current = false;
    if (!box || busy || event.button !== 0) return;
    const { pointerId, clientX, clientY } = event;

    // Listening on the window keeps hold of the player during a fast flick.
    const listening = new AbortController();
    const { signal } = listening;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - clientX;
      const dy = e.clientY - clientY;
      if (Math.hypot(dx, dy) > 8) dragged.current = true;
      if (dragged.current) box.style.transform = `translate(${dx}px, ${dy}px)`;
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
      const offset = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
      box.animate([{ transform: offset }, { transform: "none" }], {
        duration: 260,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      });
    };

    window.addEventListener("pointermove", move, { signal });
    window.addEventListener("pointerup", end, { signal });
    window.addEventListener("pointercancel", end, { signal });
  }

  return (
    <section
      ref={boxRef}
      aria-label="Music player"
      data-open={open || undefined}
      onPointerDown={startDrag}
      onClickCapture={(event) => {
        // Letting go after a drag shouldn't press the button underneath.
        if (dragged.current) event.stopPropagation();
      }}
      className={`music-player fixed bottom-[max(1rem,env(safe-area-inset-bottom))] z-[999] touch-none select-none overflow-hidden rounded-3xl border border-black bg-gray-800 text-[#b6c0cc] shadow-lg shadow-black/40 transition-[width] duration-300 ease-[cubic-bezier(0.3,1.3,0.5,1)] motion-reduce:transition-none sm:bottom-6 print:hidden ${
        side === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"
      } ${open ? "w-[min(18rem,calc(100vw-2rem))]" : "w-27"}`}
    >
      <style>{CSS}</style>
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

      {/* The terminal, shown when the player is open */}
      <div
        id="music-details"
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="w-[min(18rem,calc(100vw-2rem))] px-[19px] pt-3.5 [font-family:var(--mono)]">
            <p
              role={failed ? "alert" : undefined}
              aria-hidden={!failed}
              className={`whitespace-nowrap text-[12px] leading-5 ${failed ? "text-[#e3b341]" : "text-[#97a3b2]"}`}
            >
              {!failed && <span className="text-[#7ee787]">$ </span>}
              <span
                key={command}
                className="music-typed"
                style={{ "--letters": command.length } as React.CSSProperties}
              >
                {command}
              </span>
              <span className="music-cursor ml-0.5" />
            </p>

            <div className="my-2.5">
              <Bars
                columns={COLUMNS}
                rows={8}
                playing={playing}
                running={open}
                song={song}
                audioRef={audioRef}
              />
            </div>

            <CodeLine n={1} name="title" value={track.title} />
            {track.artist && (
              <CodeLine n={2} name="artist" value={track.artist} />
            )}

            {/* The whole song as one row of the calendar: greener is louder. */}
            <div className="relative mt-2 h-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between"
              >
                {Array.from({ length: COLUMNS }, (_, i) => {
                  const part = song?.parts[i] ?? 1;
                  const played = progress > 0 && i / COLUMNS <= progress;
                  return (
                    <span
                      key={i}
                      className="size-[5px] rounded-[28%] transition-colors duration-300"
                      style={{
                        background: played
                          ? SQUARES[part]
                          : `rgb(151 163 178 / ${0.16 + part * 0.12})`,
                      }}
                    />
                  );
                })}
              </div>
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
                className="music-seek absolute inset-0 block size-full cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-[#7ee787] disabled:cursor-default"
              />
            </div>
            <p className="flex justify-between text-[11px] leading-4 tabular-nums text-[#97a3b2]">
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
        } ${open ? "pb-1" : ""}`}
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
              <circle cx="22" cy="22" r="19" className="stroke-gray-700" />
              <circle
                cx="22"
                cy="22"
                r="19"
                pathLength={1}
                stroke="#7ee787"
                strokeDasharray={`${progress} 1`}
              />
            </svg>
            <span className="music-button grid size-8 place-items-center rounded-full bg-[#7ee787] text-[#0b0e14] transition-colors group-hover:bg-[#a5f3b0]">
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
          className={`${BUTTON} gap-1 px-2 text-[#97a3b2] hover:text-[#f3f6f9]`}
        >
          <Bars
            columns={4}
            rows={4}
            playing={playing}
            running
            song={song}
            audioRef={audioRef}
            beatRef={boxRef}
          />
          <Icon
            name="up"
            className={`size-3.5 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </section>
  );
}

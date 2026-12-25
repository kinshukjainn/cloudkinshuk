"use client";

import React, {
  Component,
  memo,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";
import {
  animateGraph,
  type GraphAnimation,
} from "../components/GraphAnimations";

/* ── TYPES ──────────────────────────────────────────────── */
type WatchItem = {
  title: string;
  category: "Anime" | "Series" | "Movie";
};

type Level = 0 | 1 | 2 | 3 | 4;

type ContributionDay = {
  date: string;
  count: number;
  level: Level;
};

type PublicProfile = {
  name: string | null;
  bio: string | null;
  publicRepos: number;
  followers: number;
  createdAt: string;
};

type PublicRepo = {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  createdAt: string;
  pushedAt: string | null;
  fork: boolean;
};

/* ── CONFIGURATION ──────────────────────────────────────── */
const CONFIG = {
  githubUsername: "kinshukjainn",
  instagram: {
    // Exactly as it appears on your profile. The link, the copy button and the
    // name on the page all use it.
    username: "kinshukjainnn",
    displayName: "Kinshuk Jain",
  },
  reads: [
    {
      title: "AWS Blogs",
      href: "https://aws.amazon.com/blogs/",
      description:
        "Launch announcements, architecture deep dives and security posts, straight from AWS.",
    },
    {
      title: "WABetaInfo",
      href: "https://wabetainfo.com/",
      description:
        "Tracks upcoming WhatsApp features by digging through beta builds before they ship.",
    },
  ],
  playlist: {
    title: "Doodle dev",
    // The "pt=" part is a private-playlist token, and Spotify expires those after
    // 7 days. Make the playlist public, then drop everything from the "?" on.
    href: "https://open.spotify.com/playlist/09MVJaYJ7dRtdabwvPQSVs?si=9b4ab54c8b2d49fa&pt=58ee1a6ad8ddb9a8bddf60e5ce72dc9f",
    // The player on the page. Spotify only shows it while the playlist is public;
    // a private one says "Page not found".
    embed:
      "https://open.spotify.com/embed/playlist/09MVJaYJ7dRtdabwvPQSVs?utm_source=generator&si=ea322f0113fe4c13",
    description:
      "Songs I can keep on repeat without getting bored, whether I'm relaxing or deep in VS Code.",
  },
  watchlist: [
    // Anime
    { title: "Attack on Titan", category: "Anime" },
    { title: "Death Note", category: "Anime" },
    { title: "Chainsaw Man", category: "Anime" },
    { title: "JoJo's Bizarre Adventure", category: "Anime" },
    { title: "Jujutsu Kaisen", category: "Anime" },
    { title: "Demon Slayer (all parts)", category: "Anime" },
    { title: "Fullmetal Alchemist: Brotherhood", category: "Anime" },
    { title: "My Hero Academia", category: "Anime" },
    // Series
    { title: "Special Ops", category: "Series" },
    { title: "Asur", category: "Series" },
    { title: "Pritam and Pedro", category: "Series" },
    { title: "Squid Game", category: "Series" },
    { title: "Mirzapur", category: "Series" },
    { title: "The Railway Men", category: "Series" },
    { title: "Mumbai Diaries 26/11", category: "Series" },
    { title: "Scam 1992", category: "Series" },
    { title: "Panchayat", category: "Series" },
    // Movies
    { title: "Oppenheimer", category: "Movie" },
    { title: "The Odyssey", category: "Movie" },
    { title: "The Substance", category: "Movie" },
    { title: "Dune", category: "Movie" },
    { title: "Dune: Part Two", category: "Movie" },
    { title: "Saiyaara", category: "Movie" },
    { title: "Chhaava", category: "Movie" },
    { title: "Avengers: Endgame", category: "Movie" },
    { title: "Avengers: Infinity War", category: "Movie" },
    { title: "Ant-Man and the Wasp: Quantumania", category: "Movie" },
    { title: "Spider-Man: Brand New Day", category: "Movie" },
    { title: "Dhurandhar", category: "Movie" },
    { title: "Dhurandhar: The Revenge", category: "Movie" },
  ] satisfies WatchItem[] as WatchItem[],
};

/* ── DESIGN TOKENS ─────────────────────────────────────────
     page     gray-900   panel   gray-800   track   gray-700
     heading  #f3f6f9    body    #b6c0cc    muted   #97a3b2
     accent   #7ee787    amber   #e3b341    bars    blue-400
   Radius steps down with size: panels 3xl, rows 2xl, controls full. */
// Change the page width here. Layouts follow the width of this column, not the
// screen, so any value works (the old page used max-w-[42rem]).
const SHELL = "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8";

const FOCUS =
  "scroll-mt-24 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const MUTED = "text-[#97a3b2]";
const PANEL = "rounded-3xl border border-black bg-gray-800";
const LINK = `rounded-md text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;

const BUTTON = `inline-flex min-h-11 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full text-[14px] font-semibold leading-none transition duration-150 active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS}`;
const SOLID = `${BUTTON} px-5 bg-[#7ee787] text-[#0b0e14] hover:bg-[#a5f3b0]`;
const SOFT = `${BUTTON} px-5 bg-gray-700 text-[#f3f6f9] hover:bg-gray-600`;
const chip = (on: boolean) =>
  `${BUTTON} px-3.5 tabular-nums ring-1 @lg:px-5 ring-inset ${
    on
      ? "bg-[#7ee787]/15 text-[#7ee787] ring-[#7ee787]/45"
      : "bg-gray-800 text-[#b6c0cc] ring-black hover:bg-gray-700 hover:text-[#f3f6f9]"
  }`;

/* ── HELPERS ───────────────────────────────────────────── */
// The locale is fixed so the server and every browser print the same text.
const num = (n: number) => n.toLocaleString("en");
const plural = (n: number, word: string, many = `${word}s`) =>
  `${num(n)} ${n === 1 ? word : many}`;

const DAY_MS = 86_400_000;
const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const prettyDate = (date: string) => dayFormat.format(utc(date));

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const WEEKDAYS = "Sun Mon Tue Wed Thu Fri Sat".split(" ");

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const TIME_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];
function timeAgo(then: number, now: number) {
  const seconds = (then - now) / 1000;
  for (const [unit, size] of TIME_UNITS) {
    if (Math.abs(seconds) >= size)
      return relative.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

const randomFrom = <T,>(list: T[]): T | undefined =>
  list[Math.floor(Math.random() * list.length)];

/* ── CLOCK ─────────────────────────────────────────────────
   The current time, to the minute. It is null in the prebuilt HTML, so a page
   built in December doesn't show last year's date to a visitor in January. */
const MINUTE = 60_000;
function subscribeToClock(notify: () => void) {
  const id = setInterval(notify, 15_000);
  document.addEventListener("visibilitychange", notify);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", notify);
  };
}
const readClock = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const useNow = () =>
  useSyncExternalStore<number | null>(subscribeToClock, readClock, () => null);

/* ── LOADING DATA ──────────────────────────────────────────
   Every request goes through here. It times out, retries brief failures, obeys
   rate limits, and keeps the last good answer in the browser so the page still
   has numbers when GitHub doesn't reply. */
type FailureKind = "offline" | "rate-limit" | "not-found" | "unavailable";

class LoadError extends Error {
  constructor(
    readonly kind: FailureKind,
    readonly retryAt = 0,
  ) {
    super(kind);
  }
}

// GitHub counts search separately from everything else.
type Quota = "core" | "search" | "calendar";
const blockedUntil: Record<Quota, number> = { core: 0, search: 0, calendar: 0 };

const REQUEST_TIMEOUT = 10_000;
const MAX_TRIES = 3;

function retryTime(headers: Headers) {
  const after = Number(headers.get("retry-after"));
  if (after > 0) return Date.now() + after * 1000;
  const reset = Number(headers.get("x-ratelimit-reset")) * 1000;
  if (headers.get("x-ratelimit-remaining") === "0" && reset > Date.now())
    return reset;
  return Date.now() + MINUTE;
}

async function requestOnce(url: string, quota: Quota): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept:
          quota === "calendar"
            ? "application/json"
            : "application/vnd.github+json",
      },
    });
    if (response.status === 403 || response.status === 429) {
      blockedUntil[quota] = retryTime(response.headers);
      throw new LoadError("rate-limit", blockedUntil[quota]);
    }
    if (response.status === 404 || response.status === 422)
      throw new LoadError("not-found");
    if (!response.ok) throw new LoadError("unavailable");
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function requestJSON(url: string, quota: Quota): Promise<unknown> {
  if (blockedUntil[quota] > Date.now())
    throw new LoadError("rate-limit", blockedUntil[quota]);
  for (let attempt = 1; ; attempt++) {
    if (!navigator.onLine) throw new LoadError("offline");
    try {
      return await requestOnce(url, quota);
    } catch (error) {
      // Anything that isn't ours is a dropped connection, a timeout or bad JSON.
      const failure =
        error instanceof LoadError ? error : new LoadError("unavailable");
      if (failure.kind !== "unavailable" || attempt >= MAX_TRIES) throw failure;
      const pause = 500 * 2 ** (attempt - 1) + Math.random() * 250;
      await new Promise((resolve) => setTimeout(resolve, pause));
    }
  }
}

type Resource<T> = {
  key: string;
  /** How long an answer counts as fresh. */
  ttl: number;
  /** Wait this long before asking, so flicking through years stays cheap. */
  delay?: number;
  load: () => Promise<T>;
};

type Entry<T> = {
  data: T | null;
  at: number;
  loading: boolean;
  error: LoadError | null;
};

const EMPTY: Entry<never> = { data: null, at: 0, loading: false, error: null };
const STORAGE_PREFIX = "random-stuff:v1:";
const entries = new Map<string, Entry<unknown>>();
const listeners = new Map<string, Set<() => void>>();

function readEntry<T>(key: string): Entry<T> {
  let entry = entries.get(key);
  if (!entry) {
    entry = EMPTY;
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_PREFIX + key) ?? "null",
      );
      if (saved && typeof saved.at === "number" && saved.data != null)
        entry = { ...EMPTY, data: saved.data, at: saved.at };
    } catch {
      // Storage is blocked or damaged. Start empty.
    }
    entries.set(key, entry);
  }
  return entry as Entry<T>;
}

function writeEntry<T>(key: string, entry: Entry<T>) {
  entries.set(key, entry);
  listeners.get(key)?.forEach((notify) => notify());
}

async function refresh<T>({ key, load }: Resource<T>) {
  if (readEntry(key).loading) return;
  writeEntry(key, { ...readEntry<T>(key), loading: true });
  try {
    const data = await load();
    const at = Date.now();
    writeEntry(key, { data, at, loading: false, error: null });
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify({ at, data }));
    } catch {
      // Storage is full or blocked. The copy in memory is enough.
    }
  } catch (error) {
    const failure =
      error instanceof LoadError ? error : new LoadError("unavailable");
    writeEntry(key, { ...readEntry<T>(key), loading: false, error: failure });
  }
}

function refreshIfStale<T>(resource: Resource<T>) {
  const { at, error, loading } = readEntry<T>(resource.key);
  if (loading || error?.kind === "not-found") return;
  if (error ? Date.now() >= error.retryAt : Date.now() - at > resource.ttl)
    void refresh(resource);
}

const noop = () => {};

function useResource<T>(resource: Resource<T> | null): Entry<T> {
  const key = resource?.key;
  const subscribe = useMemo(
    () => (notify: () => void) => {
      if (!key) return noop;
      const group = listeners.get(key) ?? new Set();
      listeners.set(key, group.add(notify));
      return () => void group.delete(notify);
    },
    [key],
  );
  const entry = useSyncExternalStore<Entry<T>>(
    subscribe,
    () => (key ? readEntry<T>(key) : EMPTY),
    () => EMPTY,
  );

  // Load on first use, then again when the visitor returns or reconnects.
  useEffect(() => {
    if (!resource) return;
    const check = () => {
      if (document.visibilityState === "visible") refreshIfStale(resource);
    };
    const timer = setTimeout(check, resource.delay ?? 0);
    window.addEventListener("online", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("online", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [resource]);

  // Search limits clear within a minute, so wait them out.
  const retryAt = entry.error?.retryAt ?? 0;
  useEffect(() => {
    if (!resource || !retryAt) return;
    const wait = retryAt - Date.now();
    if (wait > 2 * MINUTE) return;
    const timer = setTimeout(
      () => refreshIfStale(resource),
      Math.max(0, wait) + 1000,
    );
    return () => clearTimeout(timer);
  }, [resource, retryAt]);

  return entry;
}

/* ── GITHUB DATA ───────────────────────────────────────── */
const GITHUB_API = "https://api.github.com";
const CALENDAR_API = "https://github-contributions-api.jogruber.de/v4";

type Json = Record<string, unknown>;
const asObject = (value: unknown): Json => {
  if (typeof value !== "object" || value === null)
    throw new LoadError("unavailable");
  return value as Json;
};
const asList = (value: unknown): Json[] => {
  if (!Array.isArray(value)) throw new LoadError("unavailable");
  return value.map(asObject);
};
const toNumber = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;
const toText = (value: unknown) =>
  typeof value === "string" && value.trim() ? value : null;

const profileOf = (user: string): Resource<PublicProfile> => ({
  key: `profile:${user}`,
  ttl: 10 * MINUTE,
  load: async () => {
    const raw = asObject(
      await requestJSON(
        `${GITHUB_API}/users/${encodeURIComponent(user)}`,
        "core",
      ),
    );
    return {
      name: toText(raw.name),
      bio: toText(raw.bio),
      publicRepos: toNumber(raw.public_repos),
      followers: toNumber(raw.followers),
      createdAt: toText(raw.created_at) ?? "",
    };
  },
});

const reposOf = (user: string): Resource<PublicRepo[]> => ({
  key: `repos:${user}`,
  ttl: 10 * MINUTE,
  load: async () => {
    const repos: PublicRepo[] = [];
    for (let page = 1; page <= 10; page++) {
      const batch = asList(
        await requestJSON(
          `${GITHUB_API}/users/${encodeURIComponent(user)}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
          "core",
        ),
      );
      for (const raw of batch) {
        const name = toText(raw.name);
        const url = toText(raw.html_url);
        if (!name || !url?.startsWith("https://")) continue;
        repos.push({
          id: toNumber(raw.id),
          name,
          url,
          description: toText(raw.description),
          language: toText(raw.language),
          stars: toNumber(raw.stargazers_count),
          forks: toNumber(raw.forks_count),
          createdAt: toText(raw.created_at) ?? "",
          pushedAt: toText(raw.pushed_at),
          fork: raw.fork === true,
        });
      }
      if (batch.length < 100) break;
    }
    return repos;
  },
});

const calendarOf = (
  user: string,
  year: number,
  isCurrent: boolean,
): Resource<ContributionDay[]> => ({
  key: `calendar:${user}:${year}`,
  ttl: isCurrent ? 10 * MINUTE : DAY_MS,
  load: async () => {
    const raw = asObject(
      await requestJSON(
        `${CALENDAR_API}/${encodeURIComponent(user)}?y=${year}`,
        "calendar",
      ),
    );
    return asList(raw.contributions)
      .filter((day) => String(day.date).startsWith(`${year}-`))
      .map((day) => ({
        date: String(day.date),
        count: toNumber(day.count),
        level: Math.min(4, Math.max(0, toNumber(day.level))) as Level,
      }));
  },
});

type SearchKind = "commits" | "pulls" | "issues";
const searchCountOf = (
  user: string,
  year: number,
  isCurrent: boolean,
  kind: SearchKind,
): Resource<number> => {
  const dates = `${year}-01-01..${year}-12-31`;
  const query = {
    commits: `author:${user} author-date:${dates} is:public`,
    pulls: `author:${user} is:pr created:${dates} is:public`,
    issues: `author:${user} is:issue created:${dates} is:public`,
  }[kind];
  return {
    key: `${kind}:${user}:${year}`,
    ttl: isCurrent ? 10 * MINUTE : DAY_MS,
    delay: 500,
    load: async () => {
      const raw = asObject(
        await requestJSON(
          `${GITHUB_API}/search/${kind === "commits" ? "commits" : "issues"}?q=${encodeURIComponent(query)}&per_page=1`,
          "search",
        ),
      );
      if (raw.incomplete_results || typeof raw.total_count !== "number")
        throw new LoadError("unavailable");
      return raw.total_count;
    },
  };
};

function useGitHub(
  user: string,
  year: number | null,
  currentYear: number | null,
) {
  const resources = useMemo(() => {
    const isCurrent = year === currentYear;
    const ofYear = <T,>(make: (year: number) => Resource<T>) =>
      year === null ? null : make(year);
    return {
      profile: profileOf(user),
      repos: reposOf(user),
      calendar: ofYear((y) => calendarOf(user, y, isCurrent)),
      commits: ofYear((y) => searchCountOf(user, y, isCurrent, "commits")),
      pulls: ofYear((y) => searchCountOf(user, y, isCurrent, "pulls")),
      issues: ofYear((y) => searchCountOf(user, y, isCurrent, "issues")),
    };
  }, [user, year, currentYear]);

  const profile = useResource(resources.profile);
  const repos = useResource(resources.repos);
  const calendar = useResource(resources.calendar);
  const commits = useResource(resources.commits);
  const pulls = useResource(resources.pulls);
  const issues = useResource(resources.issues);
  const all = [profile, repos, calendar, commits, pulls, issues];

  return {
    profile,
    repos,
    calendar,
    commits,
    pulls,
    issues,
    busy: all.some((entry) => entry.loading),
    error: all.find((entry) => entry.error)?.error ?? null,
    refreshAll: () => {
      for (const resource of Object.values(resources))
        if (resource) void refresh(resource as Resource<unknown>);
    },
  };
}

// Every day of the year up to today. Building the dates here, rather than
// trusting the reply to be complete, keeps the weeks lined up if a day is missing.
function daysOfYear(year: number, now: number, known: ContributionDay[]) {
  const byDate = new Map(known.map((day) => [day.date, day]));
  const last = Math.min(Date.UTC(year, 11, 31), now);
  const days: ContributionDay[] = [];
  for (let time = Date.UTC(year, 0, 1); time <= last; time += DAY_MS) {
    const date = isoDay(time);
    days.push(byDate.get(date) ?? { date, count: 0, level: 0 });
  }
  return days;
}

/** Days in a row ending on the last day of the list. */
function trailingStreak(days: ContributionDay[]) {
  let length = 0;
  while (length < days.length && days[days.length - 1 - length].count > 0)
    length++;
  return length;
}

function analyse(days: ContributionDay[]) {
  let total = 0;
  let active = 0;
  let longest = 0;
  let run = 0;
  let peak: ContributionDay | null = null;
  const weekdays = Array<number>(7).fill(0);
  const months: number[] = [];

  for (const day of days) {
    const month = Number(day.date.slice(5, 7)) - 1;
    months[month] = (months[month] ?? 0) + day.count;
    weekdays[utc(day.date).getUTCDay()] += day.count;
    total += day.count;
    if (day.count > 0) active++;
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (day.count > (peak?.count ?? 0)) peak = day;
  }

  // An empty "today" doesn't break the streak, because the day isn't over.
  const counted = days.at(-1)?.count ? days : days.slice(0, -1);
  const current = trailingStreak(counted);

  return {
    total,
    active,
    longest,
    peak: peak as ContributionDay | null,
    weekdays,
    months,
    average: active ? total / active : 0,
    current,
    // The streak runs back to 1 January, so it may have started last year.
    currentReachesNewYear: current === counted.length,
  };
}

/* ── ICONS ─────────────────────────────────────────────── */
const ICONS = {
  external: "M7 17 17 7M9 7h8v8",
  refresh: "M20 11a8 8 0 1 0-.7 4.5M20 4.5V11h-6.5",
  copy: "M9 9h9.5A1.5 1.5 0 0 1 20 10.5V19a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 19V9.5M15.5 9V5A1.5 1.5 0 0 0 14 3.5H5.5A1.5 1.5 0 0 0 4 5v8.5A1.5 1.5 0 0 0 5.5 15h3",
  check: "m5 12.5 4.5 4.5L19 7.5",
  close: "M7 7l10 10M17 7 7 17",
  play: "M8 5.5v13l10.5-6.5z",
  shuffle:
    "M4 7h2.5c4.5 0 5.5 10 10 10H20M4 17h2.5c1.6 0 2.7-1.3 3.6-2.9M13.6 9.6C14.5 8.1 15.5 7 17 7h3M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5",
  up: "M12 19V5M6 11l6-6 6 6",
} as const;

function Icon({
  name,
  className = "",
}: {
  name: keyof typeof ICONS;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-4 shrink-0 ${className}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ── PRIMITIVES ────────────────────────────────────────── */
function SmartLink({
  href,
  className = LINK,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!/^https?:\/\//i.test(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Section({
  id,
  title,
  aside,
  split = Boolean(aside),
  className = "",
  children,
}: {
  id: string;
  title: string;
  /** Short text that sits under the title. */
  aside?: React.ReactNode;
  /** Puts the title beside the content when there's room. */
  split?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-4 pt-16 @3xl:pt-20 ${className}`}
    >
      <div
        className={
          split
            ? "grid gap-x-10 gap-y-5 @3xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
            : "space-y-5"
        }
      >
        <div>
          <h2
            id={`${id}-title`}
            className="group flex items-center gap-1 text-2xl font-bold tracking-tight text-[#f3f6f9] @3xl:text-[1.75rem]"
          >
            {title}
            <a
              href={`#${id}`}
              aria-label={`Link to section: ${title}`}
              className={`grid size-9 place-items-center rounded-full text-lg font-normal ${MUTED} opacity-0 transition hover:bg-gray-800 hover:text-[#7ee787] focus-visible:opacity-100 group-hover:opacity-100 ${FOCUS}`}
            >
              #
            </a>
          </h2>
          {aside && <div className="mt-2 max-w-[60ch]">{aside}</div>}
        </div>
        {split ? <div className="min-w-0">{children}</div> : children}
      </div>
    </section>
  );
}

function SubHeading({
  children,
  note,
}: {
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
      <h3 className="text-[15px] font-semibold text-[#f3f6f9]">
        <span aria-hidden="true" className="mr-2 text-[#7ee787]">
          ##
        </span>
        {children}
      </h3>
      {note && <p className={`text-[13px] leading-6 ${MUTED}`}>{note}</p>}
    </div>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className={`min-w-0 break-words text-[13px] leading-6 ${MUTED}`}>
      <span aria-hidden="true" className="text-[#7ee787]">
        ${" "}
      </span>
      {children}
    </p>
  );
}

function Pending({ className = "w-14" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[0.65em] max-w-full animate-pulse rounded-full bg-gray-700 motion-reduce:animate-none ${className}`}
    />
  );
}

function Notice({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-3xl border border-[#e3b341]/35 bg-[#e3b341]/10 px-5 py-4 text-[14px] leading-6 text-[#f0d79a]"
    >
      <p className="min-w-0 max-w-[65ch]">{children}</p>
      {action}
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  detail,
  highlight = false,
  wide = false,
}: {
  label: string;
  /** Null while loading, undefined when there is nothing to count yet. */
  value: number | null | undefined;
  max: number;
  detail?: string;
  highlight?: boolean;
  wide?: boolean;
}) {
  const share = value ? Math.max(2, (value / Math.max(1, max)) * 100) : 0;
  return (
    <li
      className={`grid min-h-8 items-center gap-x-3 text-[13px] leading-5 ${
        wide
          ? "grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)_4.25rem]"
          : "grid-cols-[2.25rem_minmax(0,1fr)_2.75rem]"
      }`}
    >
      <span
        className={`truncate ${value === undefined ? MUTED : "text-[#e6edf3]"}`}
        title={wide ? label : undefined}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`block h-2.5 overflow-hidden rounded-full forced-color-adjust-none ${
          value === undefined ? "bg-gray-700/40" : "bg-gray-700"
        }`}
      >
        <span
          className="block h-full rounded-full bg-blue-400 transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${share}%` }}
        />
      </span>
      <span
        className={`text-right tabular-nums ${highlight ? "font-semibold text-[#e3b341]" : "text-[#e6edf3]"}`}
      >
        {value === null ? (
          <Pending className="w-8" />
        ) : (
          value?.toLocaleString("en")
        )}
        {detail && <span className={`ml-2 ${MUTED}`}>{detail}</span>}
      </span>
    </li>
  );
}

// If one section ever crashes, the others keep working.
class SectionBoundary extends Component<
  { id: string; title: string; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Section id={this.props.id} title={this.props.title}>
        <Notice
          action={
            <button
              type="button"
              onClick={() => this.setState({ failed: false })}
              className={SOFT}
            >
              try again
            </button>
          }
        >
          This section couldn&apos;t be shown. The rest of the page still works.
        </Notice>
      </Section>
    );
  }
}

/* ── GITHUB: HEATMAP ───────────────────────────────────── */
const LEVEL_COLORS: Record<Level, string> = {
  0: "bg-[#161b22]",
  1: "bg-[#0e4429]",
  2: "bg-[#006d32]",
  3: "bg-[#26a641]",
  4: "bg-[#39d353]",
};
// The padding is part of the button but isn't painted, so there are no dead
// gaps between days for a finger or the mouse to fall into.
// Once the animation is running it paints the days, so these turn clear.
const CELL =
  "block aspect-square w-full rounded-[28%] bg-clip-content p-px group-data-animated/graph:bg-transparent";

const HeatCell = memo(function HeatCell({
  day,
  slot,
  selected,
}: {
  day: ContributionDay;
  slot: number;
  selected: boolean;
}) {
  return (
    <button
      type="button"
      data-date={day.date}
      data-slot={slot}
      tabIndex={selected ? 0 : -1}
      aria-label={`${plural(day.count, "contribution")} on ${prettyDate(day.date)}`}
      className={`${CELL} ${LEVEL_COLORS[day.level]} cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7ee787] ${
        selected ? "relative z-10 outline-[1.5px] outline-[#f3f6f9]" : ""
      }`}
    />
  );
});

const ARROWS: Record<string, number> = {
  ArrowLeft: -7,
  ArrowRight: 7,
  ArrowUp: -1,
  ArrowDown: 1,
  Home: -Infinity,
  End: Infinity,
};

function Heatmap({
  year,
  days,
}: {
  year: number | null;
  /** Null while the year is loading. The frame keeps its size either way. */
  days: ContributionDay[] | null;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<GraphAnimation>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const selected =
    days?.find((day) => day.date === picked) ?? days?.at(-1) ?? null;

  // Columns are weeks starting on Sunday, like GitHub. Days that haven't
  // happened yet have a place but no day, so the grid covers the whole year.
  const weeks = useMemo(() => {
    const start = Date.UTC(year ?? 2026, 0, 1);
    const length = (Date.UTC((year ?? 2026) + 1, 0, 1) - start) / DAY_MS;
    const offset = new Date(start).getUTCDay();
    return Array.from({ length: Math.ceil((offset + length) / 7) }, (_, w) => {
      let label = "";
      const cells = Array.from({ length: 7 }, (_, d) => {
        const index = w * 7 + d - offset;
        if (index < 0 || index >= length) return null;
        const date = new Date(start + index * DAY_MS);
        if (date.getUTCDate() === 1) label = MONTHS[date.getUTCMonth()];
        return { slot: index, day: days?.[index] };
      });
      return { label, cells };
    });
  }, [year, days]);

  // The days arrange themselves like the name on the home page. The buttons
  // underneath stay as they are, so pointing, tapping and the keyboard all work.
  useEffect(() => {
    const animation = animateGraph(
      panelRef.current!,
      gridRef.current!,
      canvasRef.current!,
    );
    animationRef.current = animation;
    panelRef.current!.toggleAttribute("data-animated", animation !== null);
    return () => {
      animation?.stop();
      animationRef.current = null;
    };
  }, []);
  useEffect(() => {
    animationRef.current?.show(days?.map((day) => day.level) ?? null);
  }, [days]);

  function pointAt(event: React.PointerEvent) {
    const cell = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>("[data-date]");
    if (cell && gridRef.current?.contains(cell))
      setPicked(cell.dataset.date ?? null);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const move = ARROWS[event.key];
    if (move === undefined || !days?.length || !selected) return;
    event.preventDefault();
    const from = days.indexOf(selected);
    const to =
      Math.abs(move) === Infinity
        ? move < 0
          ? 0
          : days.length - 1
        : from + move;
    const next = days[to];
    if (!next) return;
    setPicked(next.date);
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-date="${next.date}"]`)
      ?.focus();
  }

  return (
    <div
      ref={panelRef}
      className={`${PANEL} group/graph relative px-3 pb-4 pt-3 @xl:px-5 @xl:pb-5 @xl:pt-4`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full rounded-[inherit] forced-color-adjust-none"
      />
      <div className="relative flex gap-2 text-[11px] leading-none">
        <div
          aria-hidden="true"
          className={`hidden w-6 shrink-0 flex-col ${MUTED} @xl:flex`}
        >
          <span className="h-5" />
          <span className="grid flex-1 grid-rows-7 items-center">
            {WEEKDAYS.map((name, i) => (
              <span key={name}>{i % 2 ? name : ""}</span>
            ))}
          </span>
        </div>

        {/* Two half-years stacked on phones, one full row when there's room. */}
        <div
          ref={gridRef}
          role="group"
          aria-label={`Daily GitHub contributions${year ? ` in ${year}` : ""}. Use the arrow keys to move between days.`}
          aria-busy={!days}
          onPointerDown={pointAt}
          onPointerMove={pointAt}
          onKeyDown={onKeyDown}
          onFocus={(event) =>
            setPicked((event.target as HTMLElement).dataset.date ?? null)
          }
          style={{ "--weeks": weeks.length } as React.CSSProperties}
          className={`grid min-w-0 flex-1 touch-pan-y grid-cols-[repeat(27,minmax(0,1fr))] gap-y-2 forced-color-adjust-none @xl:grid-cols-[repeat(var(--weeks),minmax(0,1fr))]`}
        >
          {weeks.map(({ label, cells }, w) => (
            <div key={w} className="min-w-0">
              <span
                aria-hidden="true"
                className={`relative block h-5 ${MUTED}`}
              >
                <span className="absolute left-px top-1">{label}</span>
              </span>
              {cells.map((cell, d) =>
                cell?.day ? (
                  <HeatCell
                    key={d}
                    day={cell.day}
                    slot={cell.slot}
                    selected={cell.day === selected}
                  />
                ) : (
                  <span
                    key={d}
                    aria-hidden="true"
                    data-slot={cell?.slot}
                    className={`${CELL} ${cell ? "bg-[#161b22]/40" : ""}`}
                  />
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`relative mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] leading-6 ${MUTED}`}
      >
        <p>
          {selected ? (
            <>
              <strong className="font-semibold text-[#f3f6f9]">
                {plural(selected.count, "contribution")}
              </strong>{" "}
              on {WEEKDAYS[utc(selected.date).getUTCDay()]},{" "}
              {prettyDate(selected.date)}
            </>
          ) : (
            <Pending className="w-48" />
          )}
        </p>
        <p className="flex items-center gap-1">
          <span className="mr-1">less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              aria-hidden="true"
              className={`size-3 rounded-[28%] forced-color-adjust-none ${LEVEL_COLORS[level]}`}
            />
          ))}
          <span className="ml-1">more</span>
        </p>
      </div>
    </div>
  );
}

/* ── GITHUB: SECTION ───────────────────────────────────── */
const DASH = "—";
const clockFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

function failureText(error: LoadError) {
  switch (error.kind) {
    case "offline":
      return "You're offline. This updates by itself when you reconnect.";
    case "rate-limit":
      return `GitHub limits how often one network can ask for data. More is available at ${clockFormat.format(error.retryAt + MINUTE)}.`;
    case "not-found":
      return "GitHub has no public data for part of this page.";
    default:
      return "GitHub isn't answering right now. Give it a minute, then press refresh.";
  }
}

function GitHubSection({ username }: { username: string }) {
  const now = useNow();
  const currentYear = now === null ? null : new Date(now).getUTCFullYear();
  const [pickedYear, setPickedYear] = useState<number | null>(null);
  const year = pickedYear ?? currentYear;
  const isCurrent = year === currentYear;
  const gh = useGitHub(username, year, currentYear);

  const profile = gh.profile.data;
  const known = gh.calendar.data;
  // Changes once a day, so the calendar isn't rebuilt every minute.
  const today = now === null ? null : Math.floor(now / DAY_MS) * DAY_MS;
  const days = useMemo(
    () =>
      known && year !== null && today !== null
        ? daysOfYear(year, today, known)
        : null,
    [known, year, today],
  );
  const stats = useMemo(() => (days ? analyse(days) : null), [days]);

  // Early in January, a streak has to be followed back into last year.
  const lastYear = useResource(
    useMemo(
      () =>
        isCurrent && currentYear !== null && stats?.currentReachesNewYear
          ? calendarOf(username, currentYear - 1, false)
          : null,
      [username, isCurrent, currentYear, stats?.currentReachesNewYear],
    ),
  );
  const streak =
    (stats?.current ?? 0) +
    (stats?.currentReachesNewYear && currentYear && lastYear.data
      ? trailingStreak(daysOfYear(currentYear - 1, today ?? 0, lastYear.data))
      : 0);

  const firstYear = profile?.createdAt
    ? Number(profile.createdAt.slice(0, 4))
    : (currentYear ?? 0) - 2;
  const years =
    currentYear === null
      ? []
      : Array.from(
          { length: Math.max(1, Math.min(6, currentYear - firstYear + 1)) },
          (_, i) => currentYear - i,
        );

  const repos = gh.repos.data;
  const totals = useMemo(() => {
    if (!repos) return null;
    const counts = new Map<string, number>();
    for (const { language } of repos)
      if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
    const languages = [...counts].sort((a, b) => b[1] - a[1]);
    return {
      stars: repos.reduce((n, repo) => n + repo.stars, 0),
      forks: repos.reduce((n, repo) => n + repo.forks, 0),
      languages: languages.slice(0, 6),
      withLanguage: languages.reduce((n, [, count]) => n + count, 0),
      recent: [...repos]
        .sort((a, b) => (b.pushedAt ?? "").localeCompare(a.pushedAt ?? ""))
        .slice(0, 6),
    };
  }, [repos]);

  const monthMax = Math.max(1, ...(stats?.months ?? []));
  const weekdayMax = Math.max(1, ...(stats?.weekdays ?? []));
  const topMonth = stats?.total ? stats.months.indexOf(monthMax) : -1;
  const topWeekday = stats?.total ? stats.weekdays.indexOf(weekdayMax) : -1;

  // Null means "still loading". A dash means it couldn't be loaded.
  const fromYear = (text: (s: NonNullable<typeof stats>) => string) =>
    stats ? text(stats) : null;
  const fromEntry = <T,>(entry: Entry<T>, text: (data: T) => string) =>
    entry.data !== null
      ? text(entry.data)
      : entry.error && !entry.loading
        ? DASH
        : null;

  const numbers: [string, string | null][] = [
    ["active days", fromYear((s) => `${s.active} of ${days?.length ?? 0}`)],
    ["longest streak", fromYear((s) => plural(s.longest, "day"))],
    [
      "current streak",
      fromYear(() => (isCurrent ? plural(streak, "day") : "n/a")),
    ],
    [
      "busiest day",
      fromYear((s) =>
        s.peak
          ? `${num(s.peak.count)} on ${prettyDate(s.peak.date).slice(0, -5)}`
          : DASH,
      ),
    ],
    [
      "busiest weekday",
      fromYear(() => (topWeekday < 0 ? DASH : WEEKDAYS[topWeekday])),
    ],
    [
      "avg per active day",
      fromYear((s) => (s.active ? s.average.toFixed(1) : DASH)),
    ],
    ["commits (indexed)", fromEntry(gh.commits, num)],
    ["pull requests", fromEntry(gh.pulls, num)],
    ["issues opened", fromEntry(gh.issues, num)],
    [
      "repos created",
      fromEntry(gh.repos, (list) =>
        num(list.filter((r) => r.createdAt.startsWith(`${year}-`)).length),
      ),
    ],
  ];

  const profileFacts: [string, string | null][] = [
    ["public repos", fromEntry(gh.profile, (p) => num(p.publicRepos))],
    ["followers", fromEntry(gh.profile, (p) => num(p.followers))],
    ["stars", fromEntry(gh.repos, () => num(totals?.stars ?? 0))],
    ["forks", fromEntry(gh.repos, () => num(totals?.forks ?? 0))],
    ["joined", fromEntry(gh.profile, (p) => p.createdAt.slice(0, 4) || DASH)],
  ];

  const calendarFailed =
    !known && gh.calendar.error !== null && !gh.calendar.loading;
  const savedCopy =
    now !== null && gh.calendar.error && known
      ? ` The calendar below was saved ${timeAgo(gh.calendar.at, now)}.`
      : "";

  return (
    <Section id="github" title="GitHub activity">
      <p className="max-w-[60ch]">
        Public activity from{" "}
        <SmartLink href={`https://github.com/${username}`}>
          github.com/{username}
        </SmartLink>
        , pulled live from the GitHub API.
      </p>

      {/* Profile */}
      <div className={`${PANEL} p-5 @xl:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0 flex-[1_1_16rem]">
            <Prompt>gh api users/{username}</Prompt>
            <p className="mt-2 text-xl font-bold text-[#f3f6f9]">
              {profile?.name || username}
            </p>
            {profile?.bio && (
              <p className="mt-1 max-w-[60ch] text-[15px] leading-7">
                {profile.bio}
              </p>
            )}
          </div>
          <SmartLink href={`https://github.com/${username}`} className={SOFT}>
            open GitHub <Icon name="external" />
          </SmartLink>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-3 @lg:flex @lg:gap-x-10">
          {profileFacts.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className={`text-[13px] leading-5 ${MUTED}`}>{label}</dt>
              <dd className="text-lg font-semibold leading-7 text-[#f3f6f9]">
                {value ?? <Pending className="w-10" />}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Year picker */}
      <div
        role="group"
        aria-label="Activity year"
        className="flex min-h-11 flex-wrap gap-1.5 pt-4 @lg:gap-2"
      >
        {years.map((y) => (
          <button
            key={y}
            type="button"
            aria-pressed={y === year}
            onClick={() => setPickedYear(y === currentYear ? null : y)}
            className={chip(y === year)}
          >
            {y}
          </button>
        ))}
      </div>

      {/* Status */}
      <div className="flex items-center justify-between gap-4">
        <p className={`min-w-0 text-[14px] leading-6 ${MUTED}`}>
          <span aria-live="polite">
            {calendarFailed
              ? `The ${year} calendar couldn't be loaded.`
              : stats
                ? `${plural(stats.total, "contribution")} in ${year}, on ${plural(stats.active, "active day")}.`
                : `Loading ${year ?? "activity"}…`}
          </span>
          {now !== null && known && (
            <> Updated {timeAgo(Math.min(gh.calendar.at, now), now)}.</>
          )}
        </p>
        <button
          type="button"
          onClick={gh.refreshAll}
          disabled={gh.busy || now === null}
          className={`${SOFT} shrink-0 disabled:text-[#97a3b2]`}
        >
          <Icon
            name="refresh"
            className={gh.busy ? "animate-spin motion-reduce:animate-none" : ""}
          />
          refresh
        </button>
      </div>

      {gh.error && (
        <Notice>
          {failureText(gh.error)}
          {savedCopy}
        </Notice>
      )}

      {!calendarFailed && (
        <div className="space-y-10 pt-3">
          <div className="space-y-3">
            <SubHeading>Every day{year ? ` of ${year}` : ""}</SubHeading>
            <Heatmap key={year} year={year} days={days} />
          </div>

          <div className="space-y-3">
            <SubHeading>The year in numbers</SubHeading>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-black bg-black @xl:grid-cols-3 @3xl:grid-cols-4">
              <div className="col-span-2 flex flex-col-reverse justify-end bg-gray-800 px-4 py-4 @lg:px-5">
                <dt className={`text-[13px] leading-5 ${MUTED}`}>
                  contributions
                </dt>
                <dd className="text-4xl font-bold leading-tight tracking-tight text-[#f3f6f9]">
                  {stats ? num(stats.total) : <Pending className="w-24" />}
                </dd>
              </div>
              {numbers.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end bg-gray-800 px-4 py-4 @lg:px-5"
                >
                  <dt className={`text-[13px] leading-5 ${MUTED}`}>{label}</dt>
                  <dd className="text-lg font-semibold leading-7 text-[#f3f6f9]">
                    {value ?? <Pending />}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-x-5 gap-y-10 @3xl:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
            <div className="flex flex-col gap-3">
              <SubHeading
                note={topMonth >= 0 && `${MONTHS[topMonth]} was the busiest`}
              >
                Month by month
              </SubHeading>
              <ol
                className={`${PANEL} grid flex-1 content-around gap-x-10 px-5 py-4 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:grid-rows-6`}
              >
                {MONTHS.map((name, i) => (
                  <BarRow
                    key={name}
                    label={name}
                    value={stats ? stats.months[i] : null}
                    max={monthMax}
                    highlight={i === topMonth}
                  />
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-3">
              <SubHeading
                note={
                  topWeekday >= 0 && `${WEEKDAYS[topWeekday]} was the busiest`
                }
              >
                Day of the week
              </SubHeading>
              <ol className={`${PANEL} flex-1 px-5 py-4`}>
                {WEEKDAYS.map((name, i) => (
                  <BarRow
                    key={name}
                    label={name}
                    value={stats ? stats.weekdays[i] : null}
                    max={weekdayMax}
                    highlight={i === topWeekday}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Repositories */}
      {(totals || !gh.repos.error) && (
        <div className="space-y-10 pt-5">
          <div className="space-y-3">
            <SubHeading note="Main language of each public repository, not lines of code">
              Languages
            </SubHeading>
            <div className={`${PANEL} px-5 py-4`}>
              {totals && !totals.languages.length ? (
                <p className={`text-[14px] ${MUTED}`}>No language data yet.</p>
              ) : (
                <ol className="grid gap-x-10 @3xl:grid-cols-2">
                  {totals
                    ? totals.languages.map(([name, count]) => (
                        <BarRow
                          key={name}
                          wide
                          label={name}
                          value={count}
                          max={totals.languages[0][1]}
                          detail={`${Math.round((count / totals.withLanguage) * 100)}%`}
                        />
                      ))
                    : ["a", "b", "c", "d", "e", "f"].map((key) => (
                        <BarRow key={key} wide label="…" value={null} max={1} />
                      ))}
                </ol>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <SubHeading>Recently pushed</SubHeading>
            <ul className={`${PANEL} grid gap-1 p-2 @3xl:grid-cols-2`}>
              {totals?.recent.map((repo) => (
                <li
                  key={repo.id}
                  className="group relative rounded-2xl px-4 py-3 transition-colors hover:bg-gray-700/60 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[#7ee787]"
                >
                  <p className="flex items-center gap-2 text-[15px] leading-6">
                    {/* The link covers the whole row. */}
                    <SmartLink
                      href={repo.url}
                      className="min-w-0 break-words font-semibold text-[#7ee787] outline-none after:absolute after:inset-0"
                    >
                      {repo.name}
                    </SmartLink>
                    {repo.fork && (
                      <span className="rounded-full bg-gray-700 px-2 text-[12px] text-[#e6edf3]">
                        fork
                      </span>
                    )}
                    <Icon
                      name="external"
                      className={`ml-auto ${MUTED} transition group-hover:text-[#7ee787]`}
                    />
                  </p>
                  {repo.description && (
                    <p className="mt-0.5 line-clamp-3 break-words text-[15px] leading-6">
                      {repo.description}
                    </p>
                  )}
                  <p
                    className={`mt-1 flex flex-wrap gap-x-4 text-[13px] leading-5 ${MUTED}`}
                  >
                    {repo.language && <span>{repo.language}</span>}
                    <span>{plural(repo.stars, "star")}</span>
                    <span>{plural(repo.forks, "fork")}</span>
                    {repo.pushedAt && now !== null && (
                      <span>
                        pushed {timeAgo(Date.parse(repo.pushedAt), now)}
                      </span>
                    )}
                  </p>
                </li>
              ))}
              {totals && !totals.recent.length && (
                <li className={`px-4 py-3 text-[14px] ${MUTED}`}>
                  No public repositories yet.
                </li>
              )}
              {!totals &&
                [0, 1, 2, 3, 4, 5].map((i) => (
                  <li key={i} className="px-4 py-3">
                    <Pending className="w-40" />
                    <br />
                    <Pending className="w-64" />
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}

      <p className={`max-w-[70ch] pt-2 text-[13px] leading-6 ${MUTED}`}>
        Public data only. Contributions include commits, pull requests, issues
        and reviews. Indexed commits come from GitHub search, so they can be
        lower than the real number.
      </p>
    </Section>
  );
}

/* ── INSTAGRAM ─────────────────────────────────────────── */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and in-app browsers block the call above.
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

function InstagramSection() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const { username, displayName } = CONFIG.instagram;
  const profile = `https://www.instagram.com/${username}/`;

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <Section
      id="instagram"
      title="Instagram"
      aside="The easiest place to catch me for a quick chat about cloud, security or anime."
    >
      <div className={`${PANEL} p-5 @xl:p-6`}>
        <Prompt>open instagram.com/{username}</Prompt>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-6">
          {/* The logo and the name are one link. The username stays selectable. */}
          <div className="group relative flex min-w-0 items-center gap-5 rounded-2xl pl-1.5 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-[#7ee787]">
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-full bg-gray-700 text-[#f3f6f9] ring-2 ring-[#7ee787] ring-offset-4 ring-offset-gray-800 transition-colors group-hover:bg-[#7ee787] group-hover:text-[#0b0e14]"
            >
              <FaInstagram className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="text-xl font-bold leading-7">
                <SmartLink
                  href={profile}
                  className="break-words text-[#f3f6f9] outline-none after:absolute after:inset-0"
                >
                  {displayName}
                </SmartLink>
              </p>
              <p className={`text-[15px] leading-6 ${MUTED}`}>
                @
                <span className="relative z-10 select-all break-words">
                  {username}
                </span>
              </p>
            </div>
          </div>
          <div className="flex w-full flex-wrap gap-2 @lg:w-auto">
            <SmartLink
              href={profile}
              className={`${SOLID} flex-1 @lg:flex-none`}
            >
              open Instagram <Icon name="external" />
            </SmartLink>
            <button
              type="button"
              onClick={async () =>
                setStatus((await copyText(username)) ? "copied" : "failed")
              }
              className={`${SOFT} flex-1 @lg:flex-none`}
            >
              <Icon name={status === "copied" ? "check" : "copy"} />
              {status === "copied" ? "username copied" : "copy username"}
            </button>
          </div>
        </div>
        <p role="status" className="text-[13px] leading-6 text-[#e3b341]">
          {status === "copied" && (
            <span className="sr-only">Instagram username copied.</span>
          )}
          {status === "failed" &&
            "This browser blocked copying. Tap the username to select it."}
        </p>
      </div>
    </Section>
  );
}

/* ── READS & MUSIC ─────────────────────────────────────── */
function ReadsSection() {
  return (
    <Section id="reads" title="What I read" split>
      <ul className={`${PANEL} space-y-1 p-2`}>
        {CONFIG.reads.map((read) => (
          <li
            key={read.href}
            className="group relative flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors hover:bg-gray-700/60 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[#7ee787]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold leading-7">
                <SmartLink
                  href={read.href}
                  className="text-[#7ee787] outline-none after:absolute after:inset-0"
                >
                  {read.title}
                </SmartLink>
              </p>
              <p className="mt-0.5 text-[15px] leading-7">{read.description}</p>
            </div>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-gray-700 text-[#f3f6f9] transition-colors group-hover:bg-[#7ee787] group-hover:text-[#0b0e14]"
            >
              <Icon name="external" />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function MusicSection() {
  const { title, href, embed, description } = CONFIG.playlist;
  return (
    <Section id="music" title="On repeat" aside={description}>
      <div
        className={`${PANEL} flex flex-wrap items-center justify-between gap-x-6 gap-y-5 p-5 @xl:p-6`}
      >
        <div>
          <p className="text-xl font-bold text-[#f3f6f9]">{title}</p>
          <p className={`text-[13px] leading-6 ${MUTED}`}>Spotify playlist</p>
        </div>
        <SmartLink href={href} className={SOLID}>
          <Icon name="play" /> play on Spotify
        </SmartLink>
        {/* The page is dark and Spotify's isn't marked as such, so without
            scheme-normal browsers paint white behind the rounded corners. */}
        <iframe
          src={embed}
          title={`Spotify player: ${title}`}
          height={152}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="w-full rounded-[12px] border-0 scheme-normal"
        />
      </div>
    </Section>
  );
}

/* ── WATCHLIST ─────────────────────────────────────────── */
const CATEGORIES = [
  { key: "Anime", label: "anime", heading: "Anime" },
  { key: "Series", label: "series", heading: "Series" },
  { key: "Movie", label: "movies", heading: "Movies" },
] as const;
type Filter = "All" | WatchItem["category"];
const FILTERS: { key: Filter; label: string }[] = [
  { key: "All", label: "all" },
  ...CATEGORIES,
];

// Ignores case, accents, spaces and punctuation: "spiderman" finds "Spider-Man".
const fold = (text: string) =>
  text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");

/** Where the folded query sits in the original title, or null if it doesn't. */
function findMatch(title: string, query: string): [number, number] | null {
  if (!query) return [0, 0];
  let folded = "";
  const origin: number[] = [];
  let position = 0;
  for (const char of title) {
    for (const unit of fold(char).split("")) {
      folded += unit;
      origin.push(position);
    }
    position += char.length;
  }
  const start = folded.indexOf(query);
  if (start < 0) return null;
  return [origin[start], origin[start + query.length - 1] + 1];
}

function WatchlistSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [pick, setPick] = useState<WatchItem | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchId = useId();

  const all = CONFIG.watchlist;
  const countOf = (key: Filter) =>
    key === "All" ? all.length : all.filter((i) => i.category === key).length;

  const query = fold(search);
  const visible = all.flatMap((item) => {
    const match =
      filter === "All" || item.category === filter
        ? findMatch(item.title, query)
        : null;
    return match ? [{ item, match }] : [];
  });
  const groups = CATEGORIES.map((category) => ({
    ...category,
    rows: visible.filter(({ item }) => item.category === category.key),
  })).filter((group) => group.rows.length);

  function update(next: { filter?: Filter; search?: string }) {
    if (next.filter !== undefined) setFilter(next.filter);
    if (next.search !== undefined) setSearch(next.search);
    setPick(null);
  }

  function pickOne() {
    const pool = visible.map(({ item }) => item);
    const options = pool.length > 1 ? pool.filter((i) => i !== pick) : pool;
    setPick(randomFrom(options) ?? null);
  }

  return (
    <Section id="watchlist" title="Watchlist" className="min-h-[80svh]">
      <p className="max-w-[60ch]">
        Anime, series and movies I think everyone should watch at least once.
      </p>

      {/* Search */}
      <div className="flex min-h-14 items-center gap-3 rounded-full border border-black bg-gray-800 pl-5 pr-1.5 transition-shadow focus-within:shadow-[0_0_0_2px_#7ee787]">
        <label
          htmlFor={searchId}
          className="shrink-0 text-[14px] text-[#7ee787]"
        >
          <span aria-hidden="true">$ grep</span>
          <span className="sr-only">Search the watchlist</span>
        </label>
        <input
          ref={searchRef}
          id={searchId}
          type="search"
          value={search}
          onChange={(event) => update({ search: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === "Escape") update({ search: "" });
          }}
          placeholder="dune, titan…"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
          className="h-14 w-full min-w-0 flex-1 scroll-mt-24 appearance-none bg-transparent text-[16px] text-[#f3f6f9] caret-[#7ee787] outline-none placeholder:text-[#97a3b2] [&::-webkit-search-cancel-button]:hidden"
        />
        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              update({ search: "" });
              searchRef.current?.focus();
            }}
            className={`${BUTTON} size-11 bg-gray-700 text-[#f3f6f9] hover:bg-gray-600`}
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      {/* Filters and random pick */}
      <div className="flex flex-wrap items-center gap-1.5 @lg:gap-2">
        <div
          role="group"
          aria-label="Filter the watchlist"
          className="contents"
        >
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => update({ filter: key })}
              className={chip(filter === key)}
            >
              {label}
              <span className="text-[13px] font-normal opacity-80">
                {countOf(key)}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={pickOne}
          disabled={!visible.length}
          className={`${SOLID} ml-auto disabled:bg-gray-700 disabled:text-[#97a3b2]`}
        >
          <Icon name="shuffle" />
          {pick ? "pick another" : "pick one for me"}
        </button>
      </div>

      <p
        aria-live="polite"
        className={`min-h-7 text-[15px] leading-7 ${MUTED}`}
      >
        {pick ? (
          <>
            Tonight&apos;s pick:{" "}
            <strong className="font-semibold text-[#f3f6f9]">
              {pick.title}
            </strong>
            ,{" "}
            {pick.category === "Anime"
              ? "an anime"
              : `a ${pick.category.toLowerCase()}`}
          </>
        ) : (
          `Showing ${visible.length} of ${plural(all.length, "title")}`
        )}
      </p>

      {/* List */}
      {groups.length === 0 ? (
        <div
          className={`${PANEL} flex flex-wrap items-center justify-between gap-4 p-5 @xl:p-6`}
        >
          <p className="min-w-0 break-words">
            Nothing matches &ldquo;{search.trim()}&rdquo;
            {filter !== "All" &&
              ` in ${FILTERS.find((f) => f.key === filter)?.label}`}
            .
          </p>
          <button
            type="button"
            onClick={() => {
              update({ search: "", filter: "All" });
              searchRef.current?.focus();
            }}
            className={SOFT}
          >
            show all titles
          </button>
        </div>
      ) : (
        <div className="grid gap-5 @3xl:auto-cols-fr @3xl:grid-flow-col">
          {groups.map(({ key, heading, rows }) => (
            <div key={key} className={`${PANEL} min-w-0 px-2 pb-3 pt-5`}>
              <div className="px-4 pb-2">
                <SubHeading note={rows.length}>{heading}</SubHeading>
              </div>
              <ul
                className={
                  groups.length === 1
                    ? "gap-x-2 @lg:columns-2 @3xl:columns-3"
                    : "gap-x-2 @lg:columns-2 @3xl:columns-1"
                }
              >
                {rows.map(({ item, match: [from, to] }) => (
                  <li
                    key={item.title}
                    className={`break-inside-avoid rounded-2xl px-4 py-1.5 text-[16px] leading-7 transition-colors ${
                      pick === item
                        ? "bg-[#7ee787]/15 font-semibold text-[#7ee787]"
                        : ""
                    }`}
                  >
                    {item.title.slice(0, from)}
                    {to > from && (
                      <mark className="rounded-[4px] bg-[#e3b341]/25 text-[#f7e3ae]">
                        {item.title.slice(from, to)}
                      </mark>
                    )}
                    {item.title.slice(to)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

/* ── PAGE ──────────────────────────────────────────────── */
export default function RandomStuffPage() {
  const now = useNow();
  return (
    <div
      id="explore-top"
      className="min-h-screen overflow-x-clip bg-gray-900 text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]"
    >
      <main className={`${SHELL} pt-8 text-[17px] leading-8 sm:pt-14`}>
        {/* Layouts inside respond to this box, not to the screen. */}
        <div className="@container">
          <header>
            <p className={`flex items-center gap-3 text-[14px] ${MUTED}`}>
              <SmartLink href="/" className={chip(true)}>
                Home
              </SmartLink>
              / random-stuff
            </p>
            <h1 className="mt-8 text-[clamp(2.25rem,1.5rem+4vw,4rem)] font-extrabold leading-[1.05] tracking-tight text-[#f3f6f9]">
              Off the clock<span className="text-[#7ee787]">.</span>
            </h1>
            <p className="mt-5 max-w-[60ch]">
              The things that aren&apos;t on my resume: what my GitHub looks
              like this year, where to find me on Instagram, what I read and
              listen to, and the shows I keep recommending.
            </p>
          </header>

          <SectionBoundary id="github" title="GitHub activity">
            <GitHubSection username={CONFIG.githubUsername} />
          </SectionBoundary>
          <InstagramSection />
          <ReadsSection />
          <MusicSection />
          <SectionBoundary id="watchlist" title="Watchlist">
            <WatchlistSection />
          </SectionBoundary>
        </div>
      </main>

      <footer className={`${SHELL} mt-16 pb-10`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-t border-gray-700 pt-6 text-[14px] leading-6 ${MUTED}`}
        >
          <p>
            © {now === null ? "" : `${new Date(now).getFullYear()} `}Kinshuk
            Jain, hand-coded, no templates
          </p>
          <a href="#explore-top" className={SOFT}>
            back to top <Icon name="up" />
          </a>
        </div>
      </footer>
    </div>
  );
}

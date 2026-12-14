"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";

/* ── TYPES ──────────────────────────────────────────────── */
type WatchItem = {
  title: string;
  category: "Anime" | "Series" | "Movie";
};

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type PublicProfile = {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  name?: string | null;
  bio?: string | null;
};

type PublicRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  pushed_at: string | null;
  fork: boolean;
};

/* ── CONFIGURATION ──────────────────────────────────────── */
const CONFIG = {
  githubUsername: "kinshukjainn",
  discord: {
    username: "kijauk",
    displayName: "kinshukjainn",
    // Discord profile links look like https://discord.com/users/<numeric user id>.
    // Set this to null to hide the link.
    profileUrl: "https://discord.com/kijauk/" as string | null,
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
    href: "https://open.spotify.com/playlist/09MVJaYJ7dRtdabwvPQSVs?si=9b4ab54c8b2d49fa&pt=58ee1a6ad8ddb9a8bddf60e5ce72dc9f",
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
   Same terminal-dark palette as the home, blog and header.
     page     #0b0e14   panel   #0f131a   border  #1f2630
     heading  #f3f6f9   body    #b6c0cc   muted   #8a96a5
     accent   #7ee787   amber   #e3b341   blue    #79c0ff */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";
const LINK = `text-[#7ee787] underline decoration-[#7ee787]/40 underline-offset-[3px] transition-colors hover:text-[#a5f3b0] hover:decoration-[#a5f3b0] ${FOCUS}`;
const MUTED = "text-[#8a96a5]";
const PANEL = "rounded-md border border-[#1f2630] bg-[#0f131a]";
const TEXT_BUTTON = `min-h-9 px-1 font-mono text-[13px] transition-colors ${FOCUS}`;

/* ── HELPERS ───────────────────────────────────────────── */
const plural = (n: number, word: string, many = `${word}s`) =>
  `${n.toLocaleString()} ${n === 1 ? word : many}`;

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const prettyDate = (date: string) =>
  dayFormat.format(new Date(`${date}T00:00:00Z`));

const monthName = (index: number) =>
  new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(
    new Date(Date.UTC(2000, index, 1)),
  );

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function timeAgo(iso: string) {
  const seconds = (Date.parse(iso) - Date.now()) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size)
      return relative.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

/* ── PRIMITIVES ────────────────────────────────────────── */
function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = /^https?:\/\//i.test(href);
  if (!external) {
    return (
      <Link href={href} className={`${LINK} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${LINK} ${className}`}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 pt-14"
    >
      <h2
        id={`${id}-title`}
        className="group flex items-baseline gap-2 text-xl font-bold tracking-tight text-[#f3f6f9]"
      >
        {title}
        <a
          href={`#${id}`}
          aria-label={`Link to section: ${title}`}
          className={`font-mono text-base font-normal text-[#5b6675] opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 ${FOCUS}`}
        >
          #
        </a>
      </h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="pt-4 text-[15px] font-semibold text-[#f3f6f9]">
      <span aria-hidden="true" className="mr-2 font-mono text-[#7ee787]">
        ##
      </span>
      {children}
    </h3>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className={`font-mono text-[13px] ${MUTED}`}>
      <span aria-hidden="true" className="text-[#7ee787]">
        ${" "}
      </span>
      {children}
    </p>
  );
}

// A text bar like "██████░░░░", drawn with block characters.
function Bar({
  value,
  max,
  width = 20,
}: {
  value: number;
  max: number;
  width?: number;
}) {
  const filled =
    value > 0 ? Math.max(1, Math.round((value / Math.max(1, max)) * width)) : 0;
  return (
    <span aria-hidden="true" className="whitespace-pre tracking-[-0.05em]">
      <span className="text-[#39d353]">{"█".repeat(filled)}</span>
      <span className="text-[#1f2630]">{"█".repeat(width - filled)}</span>
    </span>
  );
}

/* ── GITHUB DATA ───────────────────────────────────────── */
async function githubJSON<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  return response.json() as Promise<T>;
}

type YearCounts = {
  commits: number | null;
  pulls: number | null;
  issues: number | null;
};

function useGitHub(username: string, year: number, attempt: number) {
  const accountKey = `${username}:${attempt}`;
  const yearKey = `${username}:${year}:${attempt}`;

  const [account, setAccount] = useState<{
    key: string;
    profile: PublicProfile | null;
    repos: PublicRepo[] | null;
    failed: boolean;
  } | null>(null);
  const [counts, setCounts] = useState<{
    key: string;
    data: YearCounts;
    failed: boolean;
  } | null>(null);
  const [contrib, setContrib] = useState<{
    key: string;
    days: ContributionDay[];
    failed: boolean;
  } | null>(null);

  // Profile and repositories (all-time).
  useEffect(() => {
    const controller = new AbortController();
    const user = encodeURIComponent(username);
    async function loadRepos() {
      const repos: PublicRepo[] = [];
      for (let page = 1; ; page++) {
        const batch = await githubJSON<PublicRepo[]>(
          `/users/${user}/repos?type=owner&per_page=100&page=${page}`,
          controller.signal,
        );
        repos.push(...batch);
        if (batch.length < 100) return repos;
      }
    }
    void Promise.allSettled([
      githubJSON<PublicProfile>(`/users/${user}`, controller.signal),
      loadRepos(),
    ]).then(([p, r]) => {
      if (controller.signal.aborted) return;
      setAccount({
        key: accountKey,
        profile: p.status === "fulfilled" ? p.value : null,
        repos: r.status === "fulfilled" ? r.value : null,
        failed: p.status === "rejected" || r.status === "rejected",
      });
    });
    return () => controller.abort();
  }, [username, accountKey]);

  // Search-based counts for the selected year.
  useEffect(() => {
    const controller = new AbortController();
    const dates = `${year}-01-01..${year}-12-31`;
    async function count(kind: "commits" | "issues", query: string) {
      const result = await githubJSON<{
        total_count: number;
        incomplete_results: boolean;
      }>(
        `/search/${kind}?q=${encodeURIComponent(query)}&per_page=1`,
        controller.signal,
      );
      if (result.incomplete_results || typeof result.total_count !== "number") {
        throw new Error("Incomplete search");
      }
      return result.total_count;
    }
    void Promise.allSettled([
      count("commits", `author:${username} author-date:${dates} is:public`),
      count("issues", `author:${username} is:pr created:${dates} is:public`),
      count("issues", `author:${username} is:issue created:${dates} is:public`),
    ]).then(([c, p, i]) => {
      if (controller.signal.aborted) return;
      setCounts({
        key: yearKey,
        data: {
          commits: c.status === "fulfilled" ? c.value : null,
          pulls: p.status === "fulfilled" ? p.value : null,
          issues: i.status === "fulfilled" ? i.value : null,
        },
        failed: [c, p, i].some((x) => x.status === "rejected"),
      });
    });
    return () => controller.abort();
  }, [username, year, yearKey]);

  // Daily contribution calendar for the selected year.
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=${year}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load contributions");
        const data = await res.json();
        if (!Array.isArray(data.contributions)) throw new Error("Invalid data");
        const today = new Date().toISOString().slice(0, 10);
        const days = (data.contributions as ContributionDay[])
          .filter((d) => d.date.startsWith(`${year}-`) && d.date <= today)
          .sort((a, b) => a.date.localeCompare(b.date));
        if (!controller.signal.aborted)
          setContrib({ key: yearKey, days, failed: false });
      } catch {
        if (!controller.signal.aborted)
          setContrib({ key: yearKey, days: [], failed: true });
      }
    })();
    return () => controller.abort();
  }, [username, year, yearKey]);

  const a = account?.key === accountKey ? account : null;
  const y = counts?.key === yearKey ? counts : null;
  const c = contrib?.key === yearKey ? contrib : null;
  return {
    profile: a?.profile ?? null,
    repos: a?.repos ?? null,
    accountFailed: a?.failed ?? false,
    yearCounts: y?.data ?? null,
    countsFailed: y?.failed ?? false,
    days: c?.days ?? [],
    contribLoading: !c,
    contribFailed: c?.failed ?? false,
  };
}

function analyse(days: ContributionDay[], year: number) {
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;

  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  // Current streak: count back from the latest day; an empty "today" doesn't break it.
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  while (i >= 0 && days[i].count > 0) {
    current++;
    i--;
  }

  const peak = days.reduce<ContributionDay | null>(
    (best, d) => (!best || d.count > best.count ? d : best),
    null,
  );

  const weekdayTotals = Array.from({ length: 7 }, () => 0);
  for (const d of days)
    weekdayTotals[new Date(`${d.date}T00:00:00Z`).getUTCDay()] += d.count;

  const isCurrentYear = year === new Date().getFullYear();
  const lastMonth = isCurrentYear ? new Date().getMonth() : 11;
  const months = Array.from({ length: lastMonth + 1 }, (_, m) => {
    const monthDays = days.filter((d) => Number(d.date.slice(5, 7)) === m + 1);
    return {
      index: m,
      count: monthDays.reduce((sum, d) => sum + d.count, 0),
      active: monthDays.filter((d) => d.count > 0).length,
    };
  });

  return {
    total,
    active,
    longest,
    current: isCurrentYear ? current : null,
    peak: peak && peak.count > 0 ? peak : null,
    average: active ? total / active : 0,
    weekdayTotals,
    months,
  };
}

/* ── GITHUB: HEATMAP ───────────────────────────────────── */
const LEVEL_COLORS: Record<ContributionDay["level"], string> = {
  0: "bg-[#161b22]",
  1: "bg-[#0e4429]",
  2: "bg-[#006d32]",
  3: "bg-[#26a641]",
  4: "bg-[#39d353]",
};

function Heatmap({
  days,
  selected,
  onSelect,
}: {
  days: ContributionDay[];
  selected: ContributionDay | null;
  onSelect: (date: string) => void;
}) {
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());
  const scrollRef = useRef<HTMLDivElement>(null);

  // On narrow screens, start scrolled to the most recent weeks.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  // Columns are weeks starting on Sunday, like GitHub.
  const weeks = useMemo(() => {
    if (!days.length) return [] as (ContributionDay | null)[][];
    const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const cells: (ContributionDay | null)[] = [
      ...Array(offset).fill(null),
      ...days,
    ];
    const out: (ContributionDay | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [days]);

  // Month label above the first week that contains the 1st of that month.
  const monthLabels = weeks.map((week) => {
    const first = week.find((d) => d && d.date.endsWith("-01"));
    return first ? monthName(Number(first.date.slice(5, 7)) - 1) : "";
  });

  function onKey(
    event: React.KeyboardEvent<HTMLButtonElement>,
    day: ContributionDay,
  ) {
    const index = days.findIndex((d) => d.date === day.date);
    const moves: Record<string, number> = {
      ArrowLeft: index - 7,
      ArrowRight: index + 7,
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: days.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = days[moves[event.key]];
    if (next) {
      onSelect(next.date);
      cellRefs.current.get(next.date)?.focus();
    }
  }

  return (
    <div ref={scrollRef} className={`${PANEL} overflow-x-auto p-2 sm:p-2.5`}>
      <div className="w-max font-mono text-[10px] leading-none text-[#6e7a8a]">
        {/* Month labels */}
        <div aria-hidden="true" className="ml-[25px] flex gap-[2px]">
          {monthLabels.map((label, i) => (
            <span key={i} className="relative h-3 w-[9px]">
              {label && <span className="absolute left-0 top-0">{label}</span>}
            </span>
          ))}
        </div>
        <div
          role="group"
          aria-label="Daily GitHub contributions. Use the arrow keys to move between days."
          className="mt-1 flex gap-[2px]"
        >
          <div
            aria-hidden="true"
            className="mr-[3px] grid w-[20px] grid-rows-[repeat(7,9px)] gap-[2px]"
          >
            {WEEKDAYS.map((d, i) => (
              <span key={d} className="text-[9px] leading-[9px]">
                {i % 2 === 1 ? d : ""}
              </span>
            ))}
          </div>
          {weeks.map((week, w) => (
            <div key={w} className="grid grid-rows-[repeat(7,9px)] gap-[2px]">
              {week.map((day, d) =>
                day ? (
                  <button
                    key={day.date}
                    ref={(node) => {
                      if (node) cellRefs.current.set(day.date, node);
                      else cellRefs.current.delete(day.date);
                    }}
                    type="button"
                    tabIndex={selected?.date === day.date ? 0 : -1}
                    onClick={() => onSelect(day.date)}
                    onMouseEnter={() => onSelect(day.date)}
                    onFocus={() => onSelect(day.date)}
                    onKeyDown={(event) => onKey(event, day)}
                    aria-label={`${plural(day.count, "contribution")} on ${prettyDate(day.date)}`}
                    className={`size-[9px] rounded-[2px] ${LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]} ${
                      selected?.date === day.date
                        ? "outline outline-1 outline-[#f3f6f9]"
                        : ""
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#7ee787]`}
                  />
                ) : (
                  <span
                    key={`empty-${d}`}
                    aria-hidden="true"
                    className="size-[9px]"
                  />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── GITHUB: SECTION ───────────────────────────────────── */
function GitHubSection({ username }: { username: string }) {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const [attempt, setAttempt] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const gh = useGitHub(username, year, attempt);

  const stats = useMemo(() => analyse(gh.days, year), [gh.days, year]);
  const ready = !gh.contribLoading && !gh.contribFailed && gh.days.length > 0;
  const selectedDay =
    gh.days.find((d) => d.date === selectedDate) ??
    gh.days[gh.days.length - 1] ??
    null;

  const firstYear = gh.profile
    ? Number(gh.profile.created_at.slice(0, 4))
    : currentYear - 2;
  const years = Array.from(
    { length: Math.min(6, currentYear - Math.min(firstYear, year) + 1) },
    (_, i) => currentYear - i,
  );

  const repos = gh.repos ?? [];
  const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
  const forks = repos.reduce((n, r) => n + r.forks_count, 0);
  const createdThisYear = repos.filter((r) =>
    r.created_at.startsWith(`${year}-`),
  ).length;

  const languageCounts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language) {
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) ?? 0) + 1,
      );
    }
  }
  const languages = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const languageTotal = [...languageCounts.values()].reduce((n, v) => n + v, 0);
  const recent = [...repos]
    .sort((a, b) => (b.pushed_at ?? "").localeCompare(a.pushed_at ?? ""))
    .slice(0, 5);

  const maxMonth = Math.max(1, ...stats.months.map((m) => m.count));
  const busiestMonth = stats.months.reduce<
    (typeof stats.months)[number] | null
  >((best, m) => (m.count > (best?.count ?? 0) ? m : best), null);
  const maxWeekday = Math.max(1, ...stats.weekdayTotals);
  const busiestWeekday = stats.weekdayTotals.indexOf(
    Math.max(...stats.weekdayTotals),
  );

  const dash = "—";
  const summary: [string, React.ReactNode][] = [
    ["contributions", ready ? stats.total.toLocaleString() : dash],
    ["active days", ready ? `${stats.active} of ${gh.days.length}` : dash],
    ["longest streak", ready ? plural(stats.longest, "day") : dash],
    [
      "current streak",
      ready
        ? stats.current === null
          ? "n/a (past year)"
          : plural(stats.current, "day")
        : dash,
    ],
    [
      "busiest day",
      ready && stats.peak
        ? `${stats.peak.count} on ${prettyDate(stats.peak.date)}`
        : dash,
    ],
    ["busiest weekday", ready && stats.total ? WEEKDAYS[busiestWeekday] : dash],
    [
      "avg per active day",
      ready && stats.active ? stats.average.toFixed(1) : dash,
    ],
    ["commits (indexed)", gh.yearCounts?.commits?.toLocaleString() ?? dash],
    ["pull requests", gh.yearCounts?.pulls?.toLocaleString() ?? dash],
    ["issues opened", gh.yearCounts?.issues?.toLocaleString() ?? dash],
    ["repos created", gh.repos ? createdThisYear.toString() : dash],
  ];

  function retry() {
    setSelectedDate(null);
    setAttempt((n) => n + 1);
  }

  return (
    <Section id="github" title="GitHub activity">
      <p>
        Public activity from{" "}
        <TextLink href={`https://github.com/${username}`}>
          github.com/{username}
        </TextLink>
        , pulled live from the GitHub API every time this page loads.
      </p>

      {/* Profile */}
      <div
        className={`${PANEL} overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6`}
      >
        <Prompt>gh api users/{username}</Prompt>
        <dl className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3">
          {(
            [
              ["name", gh.profile?.name || username],
              ["bio", gh.profile?.bio || dash],
              [
                "repos",
                gh.profile ? `${gh.profile.public_repos} public` : dash,
              ],
              [
                "followers",
                gh.profile ? gh.profile.followers.toLocaleString() : dash,
              ],
              ["stars", gh.repos ? `${stars} · forks ${forks}` : dash],
              ["joined", gh.profile ? String(firstYear) : dash],
            ] as [string, string][]
          ).map(([key, value]) => (
            <React.Fragment key={key}>
              <dt className="text-[#6e7a8a]">{key}</dt>
              <dd className="break-words text-[#e6edf3]">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      {/* Year picker */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div
          role="group"
          aria-label="Activity year"
          className="flex flex-wrap items-center gap-x-1"
        >
          {years.map((y, i) => (
            <span key={y} className="inline-flex items-center gap-x-1">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-[13px] text-[#3a4452]"
                >
                  /
                </span>
              )}
              <button
                type="button"
                aria-pressed={y === year}
                onClick={() => {
                  setYear(y);
                  setSelectedDate(null);
                }}
                className={`${TEXT_BUTTON} decoration-2 underline-offset-[6px] ${
                  y === year
                    ? "text-[#7ee787] underline"
                    : "text-[#b6c0cc] hover:text-[#f3f6f9]"
                }`}
              >
                {y}
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={retry}
          className={`${TEXT_BUTTON} ${MUTED} hover:text-[#f3f6f9]`}
        >
          ↻ refresh
        </button>
      </div>

      {/* Status */}
      <p
        aria-live="polite"
        className={`font-mono text-[13px] ${gh.contribFailed ? "text-[#f85149]" : MUTED}`}
      >
        →{" "}
        {gh.contribLoading
          ? "fetching contributions…"
          : gh.contribFailed
            ? "contribution data is unavailable right now"
            : `${plural(stats.total, "contribution")} in ${year} · ${stats.active} active days`}
      </p>

      {gh.contribFailed && (
        <p>
          <button
            type="button"
            onClick={retry}
            className={`${LINK} font-mono text-[14px]`}
          >
            try again
          </button>
        </p>
      )}

      {ready && (
        <>
          <SubHeading>Every day of {year}</SubHeading>
          <Heatmap
            days={gh.days}
            selected={selectedDay}
            onSelect={setSelectedDate}
          />
          <div
            className={`flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] ${MUTED}`}
          >
            <p aria-live="polite">
              {selectedDay
                ? `${plural(selectedDay.count, "contribution")} on ${prettyDate(selectedDay.date)}`
                : ""}
            </p>
            <p
              className="flex items-center gap-1.5"
              aria-label="Colour scale from fewer to more contributions"
            >
              less
              {([0, 1, 2, 3, 4] as const).map((level) => (
                <span
                  key={level}
                  aria-hidden="true"
                  className={`size-[10px] rounded-[2px] ${LEVEL_COLORS[level]}`}
                />
              ))}
              more
            </p>
          </div>

          <SubHeading>The year in numbers</SubHeading>
          <dl className="font-mono text-[13px] leading-7">
            {summary.map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-dashed border-[#1f2630]"
              >
                <dt className={MUTED}>{label}</dt>
                <dd className="text-right text-[#e6edf3]">{value}</dd>
              </div>
            ))}
          </dl>

          <SubHeading>Month by month</SubHeading>
          <ol className="overflow-x-auto font-mono text-[13px] leading-7">
            {[...stats.months].reverse().map((m) => (
              <li
                key={m.index}
                className="grid grid-cols-[2.5rem_auto_minmax(0,1fr)] items-baseline gap-x-3 whitespace-nowrap"
              >
                <span className={m.count ? "text-[#e6edf3]" : "text-[#5b6675]"}>
                  {monthName(m.index)}
                </span>
                <Bar value={m.count} max={maxMonth} />
                <span className={MUTED}>
                  {m.count.toLocaleString()}
                  {busiestMonth?.index === m.index && m.count > 0 && (
                    <span className="text-[#e3b341]"> ← busiest</span>
                  )}
                </span>
              </li>
            ))}
          </ol>

          <SubHeading>Day of the week</SubHeading>
          <ol className="overflow-x-auto font-mono text-[13px] leading-7">
            {WEEKDAYS.map((name, i) => (
              <li
                key={name}
                className="grid grid-cols-[2.5rem_auto_minmax(0,1fr)] items-baseline gap-x-3 whitespace-nowrap"
              >
                <span className="text-[#e6edf3]">{name}</span>
                <Bar value={stats.weekdayTotals[i]} max={maxWeekday} />
                <span className={MUTED}>
                  {stats.weekdayTotals[i].toLocaleString()}
                </span>
              </li>
            ))}
          </ol>
        </>
      )}

      {gh.repos && (
        <>
          <SubHeading>Languages</SubHeading>
          <p className={`text-[15px] leading-7 ${MUTED}`}>
            Primary language of each public repository, not lines of code.
          </p>
          {languages.length ? (
            <ol className="overflow-x-auto font-mono text-[13px] leading-7">
              {languages.map(([name, count]) => (
                <li
                  key={name}
                  className="grid grid-cols-[7.5rem_auto_minmax(0,1fr)] items-baseline gap-x-3 whitespace-nowrap"
                >
                  <span className="truncate text-[#e6edf3]">{name}</span>
                  <Bar value={count} max={languages[0][1]} width={16} />
                  <span className={MUTED}>
                    {count} · {Math.round((count / languageTotal) * 100)}%
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className={MUTED}>No language data yet.</p>
          )}

          <SubHeading>Recently pushed</SubHeading>
          {recent.length ? (
            <ul className="space-y-5">
              {recent.map((r) => (
                <li
                  key={r.id}
                  className="border-l-2 border-[#1f2630] pl-5 transition-colors hover:border-[#7ee787]/50"
                >
                  <p className="font-mono text-[15px]">
                    <TextLink href={r.html_url}>{r.name} ↗</TextLink>
                    {r.fork && (
                      <span className={`ml-2 text-[12px] ${MUTED}`}>
                        (fork)
                      </span>
                    )}
                  </p>
                  {r.description && (
                    <p className="mt-1 text-[16px] leading-7">
                      {r.description}
                    </p>
                  )}
                  <p className={`mt-1 font-mono text-[12px] ${MUTED}`}>
                    {r.language ?? "no language"} · ★ {r.stargazers_count} ·
                    forks {r.forks_count}
                    {r.pushed_at && ` · pushed ${timeAgo(r.pushed_at)}`}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className={MUTED}>No public repositories yet.</p>
          )}
        </>
      )}

      <p className={`text-[13px] leading-6 ${MUTED}`}>
        Public data only. Contributions include commits, pull requests, issues
        and reviews. Indexed commits come from GitHub search, so they can be
        lower than the real number.
        {(gh.accountFailed || gh.countsFailed) && (
          <span className="text-[#e3b341]">
            {" "}
            Some numbers couldn&apos;t be loaded (network or GitHub rate limit).
            Use refresh to try again.
          </span>
        )}
      </p>
    </Section>
  );
}

/* ── DISCORD ───────────────────────────────────────────── */
function DiscordSection() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { username, displayName, profileUrl } = CONFIG.discord;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(username);
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Section id="discord" title="Discord">
      <p>
        The easiest place to catch me for a quick chat about cloud, security or
        anime.
      </p>
      <div className={`${PANEL} px-5 py-4 font-mono text-[13px] leading-6`}>
        <Prompt>discord whois {displayName}</Prompt>
        <dl className="mt-2 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3">
          <dt className="text-[#6e7a8a]">display</dt>
          <dd className="text-[#e6edf3]">{displayName}</dd>
          <dt className="text-[#6e7a8a]">username</dt>
          <dd className="flex flex-wrap items-baseline gap-x-3">
            <span className="select-all text-[#e6edf3]">{username}</span>
            <button
              type="button"
              onClick={copy}
              className={`${LINK} text-[13px]`}
            >
              {status === "copied" ? "copied ✓" : "copy"}
            </button>
          </dd>
          {profileUrl && (
            <>
              <dt className="text-[#6e7a8a]">profile</dt>
              <dd>
                <TextLink href={profileUrl}>open in Discord ↗</TextLink>
              </dd>
            </>
          )}
        </dl>
        <p role="status" className="sr-only">
          {status === "copied" ? "Discord username copied." : ""}
        </p>
        {status === "failed" && (
          <p role="status" className="mt-2 text-[#e3b341]">
            Copy isn&apos;t available here. Select the username to copy it.
          </p>
        )}
      </div>
    </Section>
  );
}

/* ── READS & MUSIC ─────────────────────────────────────── */
function ReadsSection() {
  return (
    <Section id="reads" title="What I read">
      <ul className="space-y-5">
        {CONFIG.reads.map((read) => (
          <li
            key={read.href}
            className="border-l-2 border-[#1f2630] pl-5 transition-colors hover:border-[#7ee787]/50"
          >
            <p className="text-lg font-semibold">
              <TextLink href={read.href}>{read.title} ↗</TextLink>
            </p>
            <p className="mt-1">{read.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function MusicSection() {
  const { title, href, description } = CONFIG.playlist;
  return (
    <Section id="music" title="On repeat">
      <div className="border-l-2 border-[#1f2630] pl-5 transition-colors hover:border-[#7ee787]/50">
        <p className="text-lg font-semibold text-[#f3f6f9]">{title}</p>
        <p className={`font-mono text-[12px] ${MUTED}`}>spotify playlist</p>
        <p className="mt-2">{description}</p>
        <p className="mt-2 font-mono text-[14px]">
          <TextLink href={href}>play on Spotify ↗</TextLink>
        </p>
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

function WatchlistSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [pick, setPick] = useState<WatchItem | null>(null);
  const searchId = useId();
  const listId = useId();

  const all = CONFIG.watchlist;
  const counts = {
    All: all.length,
    Anime: all.filter((i) => i.category === "Anime").length,
    Series: all.filter((i) => i.category === "Series").length,
    Movie: all.filter((i) => i.category === "Movie").length,
  };
  const query = search.trim().toLowerCase();
  const visible = all.filter(
    (item) =>
      (filter === "All" || item.category === filter) &&
      item.title.toLowerCase().includes(query),
  );

  useEffect(() => {
    if (!pick) return;
    const frame = requestAnimationFrame(() => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document.getElementById(`${listId}-${slug(pick.title)}`)?.scrollIntoView({
        block: "center",
        behavior: reduce ? "auto" : "smooth",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pick, listId]);

  function pickOne() {
    const pool = visible.length ? visible : all;
    const options = pool.length > 1 ? pool.filter((i) => i !== pick) : pool;
    const next = options[Math.floor(Math.random() * options.length)];
    if (!visible.includes(next)) {
      setFilter("All");
      setSearch("");
    }
    setPick(next);
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "All", label: "all" },
    ...CATEGORIES.map(({ key, label }) => ({ key, label })),
  ];

  return (
    <Section id="watchlist" title="Watchlist">
      <p>
        Anime, series and movies I think everyone should watch at least once.{" "}
        <span className={MUTED}>
          {plural(counts.All, "title")}: {counts.Anime} anime, {counts.Series}{" "}
          series and {plural(counts.Movie, "movie")}.
        </span>
      </p>

      {/* Search */}
      <div className={PANEL}>
        <label htmlFor={searchId} className="sr-only">
          Search the watchlist
        </label>
        <div className="flex min-w-0 items-center gap-3 rounded-md px-4 font-mono text-[14px] transition-shadow focus-within:shadow-[0_0_0_1px_#7ee787]">
          <span aria-hidden="true" className="shrink-0 text-[#7ee787]">
            $ grep
          </span>
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setSearch("");
            }}
            placeholder="dune, titan…"
            autoComplete="off"
            spellCheck={false}
            className="min-h-12 w-full min-w-0 flex-1 bg-transparent text-[16px] text-[#f3f6f9] caret-[#7ee787] outline-none placeholder:text-[#5b6675] [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className={`shrink-0 px-1 py-2 text-[13px] ${MUTED} hover:text-[#f3f6f9] ${FOCUS}`}
            >
              clear
            </button>
          )}
        </div>
      </div>

      {/* Filters + pick */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div
          role="group"
          aria-label="Filter the watchlist"
          className="flex flex-wrap items-center gap-x-1"
        >
          {filters.map(({ key, label }, i) => (
            <span key={key} className="inline-flex items-center gap-x-1">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-[13px] text-[#3a4452]"
                >
                  /
                </span>
              )}
              <button
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`${TEXT_BUTTON} decoration-2 underline-offset-[6px] ${
                  filter === key
                    ? "text-[#7ee787] underline"
                    : "text-[#b6c0cc] hover:text-[#f3f6f9]"
                }`}
              >
                {label}{" "}
                <span
                  className={
                    filter === key ? "text-[#7ee787]/70" : "text-[#5b6675]"
                  }
                >
                  {counts[key]}
                </span>
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={pickOne}
          className={`${TEXT_BUTTON} rounded-md border border-[#1f2630] bg-[#0f131a] px-3 text-[#7ee787] hover:border-[#7ee787]/60`}
        >
          $ shuf -n 1
        </button>
      </div>

      <p aria-live="polite" className={`font-mono text-[13px] ${MUTED}`}>
        {pick ? (
          <>
            → tonight&apos;s pick:{" "}
            <span className="text-[#f3f6f9]">{pick.title}</span> (
            {pick.category.toLowerCase()})
          </>
        ) : (
          `→ showing ${visible.length} of ${counts.All} titles`
        )}
      </p>

      {/* List */}
      {visible.length === 0 ? (
        <p>
          Nothing matched &ldquo;{search.trim()}&rdquo;.{" "}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className={`${LINK} font-mono text-[14px]`}
          >
            clear search and filters
          </button>
        </p>
      ) : (
        CATEGORIES.map(({ key, heading }) => {
          const items = visible.filter((i) => i.category === key);
          if (!items.length) return null;
          return (
            <div key={key}>
              <h3 className="flex items-baseline justify-between gap-4 text-[15px] font-semibold text-[#f3f6f9]">
                <span>
                  <span
                    aria-hidden="true"
                    className="mr-2 font-mono text-[#7ee787]"
                  >
                    ##
                  </span>
                  {heading}
                </span>
                <span className={`font-mono text-[13px] font-normal ${MUTED}`}>
                  {items.length}
                </span>
              </h3>
              <ol className="mt-2">
                {items.map((item, index) => {
                  const picked = pick === item;
                  return (
                    <li
                      key={item.title}
                      id={`${listId}-${slug(item.title)}`}
                      className={`grid scroll-mt-24 grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-2 border-l-2 py-1 pl-3 transition-colors ${
                        picked
                          ? "border-[#7ee787] bg-[#7ee787]/[0.06]"
                          : "border-transparent"
                      }`}
                    >
                      <span className="font-mono text-[12px] text-[#5b6675]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={picked ? "text-[#f3f6f9]" : ""}>
                        {item.title}
                        {picked && (
                          <span className="ml-2 font-mono text-[12px] text-[#7ee787]">
                            ← tonight&apos;s pick
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })
      )}
    </Section>
  );
}

/* ── PAGE ──────────────────────────────────────────────── */
export default function RandomStuffPage() {
  const nav = [
    ["github", "github"],
    ["discord", "discord"],
    ["reads", "reads"],
    ["music", "music"],
    ["watchlist", "watchlist"],
  ] as const;

  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#b6c0cc] antialiased scheme-dark selection:bg-[#7ee787] selection:text-[#0b0e14]">
      <main
        id="explore-top"
        className="mx-auto w-full max-w-[42rem] scroll-mt-20 px-5 pb-16 pt-12 text-[17px] leading-8 sm:px-6 sm:pt-16"
      >
        <header>
          <p className="font-mono text-[13px]">
            <TextLink href="/">cd ~</TextLink>
            <span className={MUTED}> / random-stuff</span>
          </p>
          <h1 className="mt-6 text-[28px] font-extrabold leading-tight tracking-tight text-[#f3f6f9] sm:text-4xl">
            Off the clock<span className="text-[#7ee787]">.</span>
          </h1>
          <p className="mt-4">
            The things that aren&apos;t on my resume: what my GitHub looks like
            this year, where to find me on Discord, what I read and listen to,
            and the shows I keep recommending.
          </p>
          <nav aria-label="On this page" className="mt-6">
            <ul className="flex flex-wrap gap-x-1 gap-y-1 font-mono text-[13px]">
              {nav.map(([id, label], i) => (
                <li key={id} className="flex items-center gap-x-1">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[#3a4452]">
                      /
                    </span>
                  )}
                  <a
                    href={`#${id}`}
                    className={`px-1 text-[#8a96a5] transition-colors hover:text-[#7ee787] ${FOCUS}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <GitHubSection username={CONFIG.githubUsername} />
        <DiscordSection />
        <ReadsSection />
        <MusicSection />
        <WatchlistSection />
      </main>

      <footer className="mx-auto w-full max-w-[42rem] border-t border-[#1f2630] px-5 py-8 sm:px-6">
        <div
          className={`flex flex-wrap items-center justify-between gap-3 font-mono text-[13px] ${MUTED}`}
        >
          <p>
            © {new Date().getFullYear()} Kinshuk Jain · hand-coded, no templates
          </p>
          <a href="#explore-top" className={LINK}>
            back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

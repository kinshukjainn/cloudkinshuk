"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ChevronsRight,
  GitCommit,
  GitBranch,
  ExternalLink,
  Hash,
  Film,
  BookOpen,
  Music2,
  RefreshCw,
  ArrowUpRight,
  Search,
  GitFork,
  Star,
  GitPullRequest,
  CircleDot,
  FolderGit2,
  Activity,
  CalendarDays,
  Tv,
  Clapperboard,
  LayoutGrid,
  List,
  Users,
  Shuffle,
  Flame,
  Trophy,
  X,
} from "lucide-react";

/* ── TYPES ──────────────────────────────────────────────── */
type WatchItem = {
  title: string;
  category: "Anime" | "Movie" | "Series";
};

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

/* ── CONFIGURATION ──────────────────────────────────────── */
const RANDOM_CONFIG = {
  githubUsername: "kinshukjainn",
  discord: {
    username: "kijauk",
    displayTag: "kinshukjainn",
    inviteOrProfileUrl: "https://discord.com/kijauk/",
  },
  watchBanner: {
    image: "/randomprofile.png",
    subtitle: "Personal Watchlist Recomendations",
  },
  watchlist: [
    // Anime
    { title: "Attack on Titan", category: "Anime" },
    { title: "Death Note", category: "Anime" },
    { title: "Chainsaw Man", category: "Anime" },
    { title: "Jojos Bizare adventure", category: "Anime" },
    { title: "Jujutsu Kaisen", category: "Anime" },
    { title: "Demon Slayer(all Parts)", category: "Anime" },
    { title: "Fullmetal Alchemist: Brotherhood", category: "Anime" },
    { title: "My hero Academia", category: "Anime" },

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
    { title: "Oppenhiemer", category: "Movie" },
    { title: "Oddesey", category: "Movie" },
    { title: "The Substance", category: "Movie" },
    { title: "Dune", category: "Movie" },
    { title: "Dune part -2 ", category: "Movie" },
    { title: "Saiyaara", category: "Movie" },
    { title: "Chaava", category: "Movie" },
    { title: "Avengers : Endgame", category: "Movie" },
    { title: "Avengers : Infinity war", category: "Movie" },
    { title: "Ant-man and the wasp Quantamania", category: "Movie" },
    { title: "Spider Man: Brand new Day", category: "Movie" },
    { title: "Dhurandhar", category: "Movie" },
    { title: "Dhurandhar: The Revenge", category: "Movie" },
  ] as WatchItem[],
};

/* ── DESIGN TOKENS ─────────────────────────────────────────
   nodejs.org-style palette, shared with the home, blog and header. */
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84ba64]";
const surface = "min-w-0 rounded-lg border border-[#232b38] bg-[#111824]";
const panel =
  "min-w-0 overflow-hidden rounded-lg border border-[#2a3341] bg-[#0a0e15] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]";
const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-center text-sm font-medium leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;
const darkButton = "text-[#84ba64] hover:bg-[#161d28] hover:text-[#99cc7d]";
const lightButton =
  "bg-[#417e38] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-[#4b9141]";
const outlineButton =
  "border border-[#2f3846] bg-[#0d121c]/70 font-semibold text-white hover:border-[#4a5566] hover:bg-[#151c27]";
const iconSurface =
  "grid shrink-0 place-items-center rounded-md border border-[#3e7a35] bg-[#417e38]/15 text-[#99cc7d]";
const eyebrow = "font-mono text-xs font-semibold uppercase tracking-[0.14em]";

const tabClass = (active: boolean) =>
  `relative inline-flex shrink-0 items-center gap-2 rounded-sm py-3.5 text-sm font-semibold transition-colors ${focus} ${
    active ? "text-[#84ba64]" : "text-[#e6edf3] hover:text-white"
  }`;

function TabUnderline({ top = false }: { top?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-0 ${top ? "top-0" : "-bottom-px"} h-0.5 rounded-full bg-[#84ba64]`}
    />
  );
}

const HEX_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='41.569' height='72' viewBox='0 0 41.569 72'><path d='M20.785 0L41.569 12V36L20.785 48L0 36V12ZM20.785 48V72' fill='none' stroke='rgba(255,255,255,0.07)' stroke-width='1'/></svg>",
)}")`;

function HexBackdrop() {
  const mask =
    "radial-gradient(ellipse 60% 60% at 65% 45%, #000 15%, transparent 72%)";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: HEX_PATTERN,
          backgroundSize: "41.569px 72px",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 48% at 65% 45%, rgba(95,160,78,0.17), transparent 70%)",
        }}
      />
    </div>
  );
}

/* ── SHARED COMPONENTS ──────────────────────────────────── */
function SectionHeading({
  title,
  id,
  icon: Icon,
  eyebrow: label,
  paired = false,
}: {
  title: string;
  id: string;
  icon: React.ElementType;
  eyebrow: string;
  paired?: boolean;
}) {
  return (
    <div
      className={`mb-6 text-left ${paired ? "lg:flex lg:min-h-[88px] lg:flex-col lg:justify-end" : ""}`}
    >
      <p className={`flex items-center gap-2 text-[#84ba64] ${eyebrow}`}>
        <Icon
          aria-hidden="true"
          className="size-3.5 shrink-0"
          strokeWidth={2.2}
        />
        {label}
      </p>
      <h2
        id={id}
        className="mt-3 scroll-mt-24 text-3xl font-semibold leading-tight tracking-tight text-white [overflow-wrap:anywhere] sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  );
}

function ActionLink({
  href,
  children,
  icon: Icon = ExternalLink,
  variant = "link",
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ElementType;
  variant?: "link" | "outline";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${buttonBase} ${variant === "outline" ? outlineButton : `${darkButton} justify-start`} w-full sm:w-fit`}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function ResourceRow({
  title,
  href,
  description,
  action = "Visit website",
}: {
  title: string;
  href: string;
  description?: string;
  action?: string;
}) {
  return (
    <article className="grid min-w-0 gap-3 py-5 first:pt-0 last:pb-0">
      <div className="flex min-w-0 items-start gap-3">
        <span className={`${iconSurface} size-10`}>
          <ChevronsRight
            aria-hidden="true"
            className="size-5"
            strokeWidth={2}
          />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-white [overflow-wrap:anywhere]">
            {title}
          </h3>
          {description && (
            <p className="mt-2 max-w-[72ch] text-[15px] leading-[1.75] text-[#c9d1d9] sm:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="pl-[52px]">
        <ActionLink href={href}>{action}</ActionLink>
      </div>
    </article>
  );
}

/* ── GITHUB DATA ────────────────────────────────────────── */
const levelColors: Record<ContributionDay["level"], string> = {
  0: "bg-[#161d28]",
  1: "bg-[#1f3a1d]",
  2: "bg-[#2f5f29]",
  3: "bg-[#4b9141]",
  4: "bg-[#99cc7d]",
};

type ContributionWeek = (ContributionDay | null)[];

function groupIntoWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (!days.length) return [];
  // Align the first column to Sunday, rather than shifting weekdays.
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: ContributionWeek = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...days,
  ];
  const weeks: ContributionWeek[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

type PublicProfile = {
  public_repos: number;
  followers: number;
  created_at: string;
  name?: string | null;
  bio?: string | null;
  avatar_url?: string;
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
type YearStats = {
  commits: number | null;
  pulls: number | null;
  issues: number | null;
};
async function githubJSON<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  return response.json() as Promise<T>;
}
function useGitHubAnalytics(username: string, year: number, attempt: number) {
  const [account, setAccount] = useState<{
    key: string;
    profile: PublicProfile | null;
    repos: PublicRepo[] | null;
    warning: boolean;
  } | null>(null);
  const [annual, setAnnual] = useState<{
    key: string;
    data: YearStats;
    warning: boolean;
  } | null>(null);
  const accountKey = `${username}:${attempt}`,
    annualKey = `${username}:${year}:${attempt}`;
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
      if (!controller.signal.aborted)
        setAccount({
          key: accountKey,
          profile: p.status === "fulfilled" ? p.value : null,
          repos: r.status === "fulfilled" ? r.value : null,
          warning: p.status === "rejected" || r.status === "rejected",
        });
    });
    return () => controller.abort();
  }, [username, accountKey]);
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
      if (result.incomplete_results || typeof result.total_count !== "number")
        throw new Error("Incomplete search");
      return result.total_count;
    }
    void Promise.allSettled([
      count("commits", `author:${username} author-date:${dates} is:public`),
      count("issues", `author:${username} is:pr created:${dates} is:public`),
      count("issues", `author:${username} is:issue created:${dates} is:public`),
    ]).then(([c, p, i]) => {
      if (!controller.signal.aborted)
        setAnnual({
          key: annualKey,
          data: {
            commits: c.status === "fulfilled" ? c.value : null,
            pulls: p.status === "fulfilled" ? p.value : null,
            issues: i.status === "fulfilled" ? i.value : null,
          },
          warning: [c, p, i].some((x) => x.status === "rejected"),
        });
    });
    return () => controller.abort();
  }, [username, year, annualKey]);
  const a = account?.key === accountKey ? account : null,
    y = annual?.key === annualKey ? annual : null;
  return {
    profile: a?.profile,
    repos: a?.repos,
    year: y?.data,
    warning: a?.warning || y?.warning,
  };
}

/* ── GITHUB: SMALL HELPERS ─────────────────────────────── */
// Deterministic 7-character "commit hash" for each month row (decorative).
function shortHash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

// Green ramp used by the commit-tree bars (dark → light).
const RAMP = Array.from({ length: 20 }, (_, i) => {
  const t = i / 19;
  const from = [43, 85, 37];
  const to = [153, 204, 125];
  const [r, g, b] = from.map((c, k) => Math.round(c + (to[k] - c) * t));
  return `rgb(${r}, ${g}, ${b})`;
});

const LANG_COLORS = [
  "#84ba64",
  "#6cb0ef",
  "#f5b97a",
  "#b4a7f5",
  "#7dc8f5",
  "#f28b82",
  "#5fd4b6",
  "#9aa4b2",
];

const relativeFormat = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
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
    if (Math.abs(seconds) >= size) {
      return relativeFormat.format(Math.round(seconds / size), unit);
    }
  }
  return "just now";
}

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const prettyDate = (date: string) =>
  dayFormat.format(new Date(`${date}T00:00:00Z`));

type MonthRow = {
  name: string;
  index: number;
  days: ContributionDay[];
  count: number;
};

/* ── GITHUB: COMMIT TREE ───────────────────────────────────
   The year drawn as `git log --graph`: every month is a commit on main,
   newest at the top, with a 20-block bar for its contribution volume. */
function CommitTree({
  username,
  year,
  months,
  selectedDate,
  onSelect,
}: {
  username: string;
  year: number;
  months: MonthRow[];
  selectedDate: string | null;
  onSelect: (date: string) => void;
}) {
  const now = new Date();
  const lastMonth = year === now.getFullYear() ? now.getMonth() : 11;
  const visible = months.slice(0, lastMonth + 1);
  const maxCount = Math.max(1, ...visible.map((m) => m.count));
  const busiest = visible.reduce<MonthRow | null>(
    (best, m) => (m.count > (best?.count ?? 0) ? m : best),
    null,
  );
  const rows = [...visible].reverse();

  return (
    <div className="min-w-0">
      <ol className="min-w-0 font-mono text-[13px]">
        {rows.map((row, r) => {
          const first = r === 0;
          const last = r === rows.length - 1;
          const peak = row.days.reduce<ContributionDay | null>(
            (best, d) => (!best || d.count > best.count ? d : best),
            null,
          );
          const filled = row.count
            ? Math.max(1, Math.round((row.count / maxCount) * RAMP.length))
            : 0;
          const selected =
            !!selectedDate && row.days.some((d) => d.date === selectedDate);
          const active = row.count > 0;
          return (
            <li
              key={row.name}
              className="grid min-w-0 grid-cols-[1.75rem_minmax(0,1fr)]"
            >
              {/* Graph rail */}
              <div aria-hidden="true" className="relative">
                <span
                  className={`absolute left-1/2 w-px -translate-x-1/2 bg-[#2f3846] ${first ? "top-1/2" : "top-0"} ${last ? "bottom-1/2" : "bottom-0"}`}
                />
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
                    first
                      ? "size-4 border-[#99cc7d] bg-[#417e38] shadow-[0_0_0_4px_rgba(95,160,78,0.18)]"
                      : active
                        ? "size-3 border-[#84ba64] bg-[#2f5f29]"
                        : "size-3 border-[#4a5566] bg-[#0a0e15]"
                  }`}
                />
              </div>

              <button
                type="button"
                disabled={!peak || !active}
                onClick={() => peak && onSelect(peak.date)}
                aria-label={`${row.name} ${year}: ${row.count} contributions${peak && active ? `, busiest day ${prettyDate(peak.date)}` : ""}`}
                aria-pressed={selected}
                className={`my-0.5 grid min-h-12 w-full min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-md px-3 py-2 text-left transition-colors motion-reduce:transition-none sm:grid-cols-[4.5rem_minmax(9rem,13rem)_minmax(0,1fr)_7.5rem] ${focus} ${
                  selected
                    ? "bg-[#417e38]/15 ring-1 ring-inset ring-[#3e7a35]"
                    : "enabled:hover:bg-[#161d28]"
                } disabled:cursor-default`}
              >
                <span className="text-[#f5b97a]">
                  {shortHash(`${username}-${year}-${row.index}-${row.count}`)}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className={active ? "text-white" : "text-[#9aa4b2]"}>
                    {row.name}
                  </span>
                  {first && (
                    <span className="block whitespace-nowrap text-[#9aa4b2] sm:ml-2 sm:inline">
                      (<span className="text-[#7dc8f5]">HEAD</span>
                      <span className="hidden sm:inline">
                        <span className="text-[#7dc8f5]"> → </span>
                        <span className="text-[#84ba64]">main</span>
                      </span>
                      )
                    </span>
                  )}
                  {busiest &&
                    busiest.name === row.name &&
                    busiest.count > 0 && (
                      <span className="block whitespace-nowrap text-[#9aa4b2] sm:ml-2 sm:inline">
                        (
                        <span className="text-[#f5b97a]">
                          <span className="hidden sm:inline">tag: </span>busiest
                        </span>
                        )
                      </span>
                    )}
                </span>
                <span className="order-3 text-right tabular-nums sm:order-4">
                  {active ? (
                    <>
                      <span className="text-white">
                        {row.count.toLocaleString()}
                      </span>
                      <span className="text-[#9aa4b2]">
                        {" "}
                        · max {peak?.count}
                      </span>
                    </>
                  ) : (
                    <span className="text-[#9aa4b2]">no activity</span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="order-4 col-span-3 grid gap-[3px] sm:order-3 sm:col-span-1"
                  style={{
                    gridTemplateColumns: `repeat(${RAMP.length}, minmax(0, 1fr))`,
                  }}
                >
                  {RAMP.map((color, i) => (
                    <span
                      key={i}
                      className="h-2.5 rounded-[2px]"
                      style={{ background: i < filled ? color : "#161d28" }}
                    />
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 border-t border-[#232b38] pt-3 font-mono text-xs leading-relaxed text-[#9aa4b2]">
        <span className="text-[#84ba64]">●</span> commit = one month ·{" "}
        <span className="text-[#f5b97a]">hash</span> is decorative · bar = share
        of the busiest month · select a month to jump to its busiest day
      </p>
    </div>
  );
}

/* ── GITHUB: REPOSITORIES ──────────────────────────────── */
function RepositoryInsights({ repos }: { repos: PublicRepo[] }) {
  const languageCounts = new Map<string, number>();
  for (const repo of repos)
    if (repo.language)
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) ?? 0) + 1,
      );
  const languages = [...languageCounts.entries()].sort((a, b) => b[1] - a[1]);
  const top = languages.slice(0, 7);
  const rest = languages.slice(7).reduce((n, [, count]) => n + count, 0);
  const slices = rest ? [...top, ["Other", rest] as [string, number]] : top;
  const total = slices.reduce((n, [, count]) => n + count, 0);
  const recent = [...repos]
    .sort((a, b) => (b.pushed_at ?? "").localeCompare(a.pushed_at ?? ""))
    .slice(0, 6);

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0">
        <h4 className="text-lg font-semibold text-white">
          Repository languages
        </h4>
        <p className="mt-1 text-sm text-[#aab4c3]">
          Primary language by repository, not lines of code.
        </p>
        {slices.length ? (
          <>
            <div
              aria-hidden="true"
              className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-[#161d28]"
            >
              {slices.map(([name, count], i) => (
                <span
                  key={name}
                  className="h-full border-r-2 border-[#0a0e15] last:border-r-0"
                  style={{
                    width: `${(count / total) * 100}%`,
                    background: LANG_COLORS[i % LANG_COLORS.length],
                  }}
                />
              ))}
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {slices.map(([name, count], i) => (
                <li
                  key={name}
                  className="flex min-w-0 items-center gap-2 text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ background: LANG_COLORS[i % LANG_COLORS.length] }}
                  />
                  <span className="min-w-0 flex-1 truncate text-[#e6edf3]">
                    {name}
                  </span>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#9aa4b2]">
                    {count} · {Math.round((count / total) * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-4 text-sm text-[#aab4c3]">No language data.</p>
        )}
      </div>

      <div className="min-w-0">
        <h4 className="text-lg font-semibold text-white">Recently pushed</h4>
        <p className="mt-1 text-sm text-[#aab4c3]">
          Latest public repository updates, not necessarily your own commits.
        </p>
        <ol className="mt-4 min-w-0 divide-y divide-[#232b38] rounded-md border border-[#232b38] bg-[#0d121c]">
          {recent.length ? (
            recent.map((r) => {
              const langIndex = languages.findIndex(
                ([name]) => name === r.language,
              );
              return (
                <li key={r.id}>
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block min-w-0 px-4 py-3 transition-colors hover:bg-[#111824] ${focus} focus-visible:outline-offset-[-2px]`}
                  >
                    <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-[#84ba64] group-hover:text-[#99cc7d]">
                      <FolderGit2
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                      <span className="min-w-0 flex-1 truncate">{r.name}</span>
                      {r.fork && (
                        <span className="rounded border border-[#2f3846] px-1.5 font-mono text-[11px] font-medium text-[#aab4c3]">
                          fork
                        </span>
                      )}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </div>
                    {r.description && (
                      <p className="mt-1 line-clamp-1 text-sm text-[#c9d1d9]">
                        {r.description}
                      </p>
                    )}
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#9aa4b2]">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full"
                          style={{
                            background:
                              langIndex >= 0 && langIndex < 7
                                ? LANG_COLORS[langIndex]
                                : "#4a5566",
                          }}
                        />
                        {r.language ?? "No language"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star aria-hidden="true" className="size-3" />
                        {r.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork aria-hidden="true" className="size-3" />
                        {r.forks_count}
                      </span>
                      <span>
                        {r.pushed_at
                          ? `pushed ${timeAgo(r.pushed_at)}`
                          : "no push date"}
                      </span>
                    </div>
                  </a>
                </li>
              );
            })
          ) : (
            <li className="px-4 py-3 text-sm text-[#aab4c3]">
              No public repositories.
            </li>
          )}
        </ol>
      </div>
    </div>
  );
}

/* ── GITHUB: MAIN PANEL ────────────────────────────────── */
type GitHubTab = "contributions" | "tree" | "repos";

function GitHubActivity({ username }: { username: string }) {
  const [attempt, setAttempt] = useState(0);
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [tab, setTab] = useState<GitHubTab>("contributions");
  const [avatarOk, setAvatarOk] = useState(true);
  const tabsId = useId();
  const requestKey = `${username}:${year}:${attempt}`;
  const analytics = useGitHubAnalytics(username, year, attempt);
  const [result, setResult] = useState<{
    key: string;
    days: ContributionDay[];
    total: number;
    error: boolean;
  } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());

  const loading = result?.key !== requestKey;
  const days = !loading && result ? result.days : [];
  const total = !loading && result ? result.total : 0;
  const error = !loading && result ? result.error : false;
  const ready = !loading && !error && days.length > 0;
  const selectedDay =
    days.find((day) => day.date === selectedDate) ??
    days[days.length - 1] ??
    null;
  const hoveredDay = days.find((day) => day.date === hoveredDate) ?? null;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=${year}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load GitHub activity");
        const data = await res.json();
        if (!Array.isArray(data.contributions)) {
          throw new Error("Invalid contribution data");
        }
        const today = new Date().toISOString().slice(0, 10);
        const contributions: ContributionDay[] = [...data.contributions]
          .filter(
            (day: ContributionDay) =>
              day.date.startsWith(`${year}-`) && day.date <= today,
          )
          .sort((a, b) => a.date.localeCompare(b.date));
        if (controller.signal.aborted) return;
        setResult({
          key: requestKey,
          days: contributions,
          total: contributions.reduce((sum, day) => sum + day.count, 0),
          error: false,
        });
      } catch {
        if (!controller.signal.aborted) {
          setResult({ key: requestKey, days: [], total: 0, error: true });
        }
      }
    }

    void fetchContributions();
    return () => controller.abort();
  }, [username, year, requestKey]);

  function retry() {
    setSelectedDate(null);
    setHoveredDate(null);
    setAttempt((value) => value + 1);
  }

  const weeks = groupIntoWeeks(days);
  const inspectedDay = hoveredDay ?? selectedDay;
  const currentYear = new Date().getFullYear();
  const firstYear = analytics.profile
    ? Number(analytics.profile.created_at.slice(0, 4))
    : Math.max(2008, currentYear - 8);
  const years = Array.from(
    { length: Math.max(1, currentYear - Math.min(firstYear, year) + 1) },
    (_, i) => currentYear - i,
  );
  const activeDays = days.filter((day) => day.count > 0).length;
  let longest = 0,
    run = 0,
    previous = 0;
  for (const day of days) {
    const timestamp = Date.parse(day.date + "T00:00:00Z");
    run = day.count ? (timestamp - previous === 86400000 ? run + 1 : 1) : 0;
    longest = Math.max(longest, run);
    previous = timestamp;
  }
  const peak = days.reduce<ContributionDay | null>(
    (best, day) => (!best || day.count > best.count ? day : best),
    null,
  );
  const months: MonthRow[] = Array.from({ length: 12 }, (_, i) => {
    const monthDays = days.filter((d) => Number(d.date.slice(5, 7)) === i + 1);
    return {
      name: new Intl.DateTimeFormat("en", {
        month: "short",
        timeZone: "UTC",
      }).format(new Date(Date.UTC(year, i, 1))),
      index: i,
      days: monthDays,
      count: monthDays.reduce((sum, d) => sum + d.count, 0),
    };
  });
  const stars = analytics.repos?.reduce((n, r) => n + r.stargazers_count, 0);
  const forks = analytics.repos?.reduce((n, r) => n + r.forks_count, 0);
  const createdThisYear = analytics.repos?.filter((r) =>
    r.created_at.startsWith(`${year}-`),
  ).length;
  const avatar =
    analytics.profile?.avatar_url ||
    `https://github.com/${encodeURIComponent(username)}.png?size=128`;

  function handleGraphKey(
    event: React.KeyboardEvent<HTMLButtonElement>,
    day: ContributionDay,
  ) {
    const index = days.findIndex((item) => item.date === day.date);
    let nextIndex: number;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = index - 7;
        break;
      case "ArrowRight":
        nextIndex = index + 7;
        break;
      case "ArrowUp":
        nextIndex = index - 1;
        break;
      case "ArrowDown":
        nextIndex = index + 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = days.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const nextDay = days[nextIndex];
    if (nextDay) {
      setHoveredDate(null);
      setSelectedDate(nextDay.date);
      cellRefs.current.get(nextDay.date)?.focus();
    }
  }

  const tabs: { key: GitHubTab; label: string; Icon: React.ElementType }[] = [
    { key: "contributions", label: "Contributions", Icon: Activity },
    { key: "tree", label: "Commit tree", Icon: GitBranch },
    { key: "repos", label: "Repositories", Icon: FolderGit2 },
  ];

  const yearStats = [
    { label: "Contributions", value: ready ? total : null, Icon: Activity },
    {
      label: "Active days",
      value: ready ? activeDays : null,
      Icon: CalendarDays,
    },
    {
      label: "Longest streak",
      value: ready ? longest : null,
      Icon: Flame,
      unit: "days",
    },
    {
      label: "Busiest day",
      value: ready ? peak?.count : null,
      Icon: Trophy,
      unit: peak ? prettyDate(peak.date) : undefined,
    },
    {
      label: "Indexed commits",
      value: analytics.year?.commits,
      Icon: GitCommit,
    },
    { label: "PRs opened", value: analytics.year?.pulls, Icon: GitPullRequest },
    { label: "Issues opened", value: analytics.year?.issues, Icon: CircleDot },
    { label: "Repos created", value: createdThisYear, Icon: FolderGit2 },
  ];

  const statusLine = loading
    ? "fetching contributions…"
    : error
      ? "error: contribution data is unavailable right now"
      : `${total.toLocaleString()} contributions · ${activeDays} active days · longest streak ${longest}d`;

  const loader = (
    <div
      role="status"
      className="grid min-h-44 place-items-center py-6 text-sm text-[#aab4c3]"
    >
      <span className="flex items-center gap-3">
        <RefreshCw
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin text-[#84ba64] motion-reduce:animate-none"
        />
        Fetching contributions…
      </span>
    </div>
  );
  const failure = (
    <div className="flex min-h-44 flex-col items-center justify-center gap-4 py-6 text-center">
      <p className="text-sm leading-relaxed text-[#c9d1d9]">
        The contribution data could not be loaded. Please try again.
      </p>
      <button
        type="button"
        onClick={retry}
        className={`${buttonBase} ${outlineButton}`}
      >
        <RefreshCw aria-hidden="true" className="size-4" /> Try again
      </button>
    </div>
  );
  const empty = (
    <p className="py-12 text-center text-sm text-[#c9d1d9]">
      No contribution data was returned.
    </p>
  );

  return (
    <div className={panel}>
      {/* Profile card */}
      <div className="flex min-w-0 flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-[#161d28] ring-2 ring-[#3e7a35] ring-offset-2 ring-offset-[#0a0e15]">
          {avatarOk ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              ref={(node) => {
                // The image can fail before hydration attaches onError.
                if (node?.complete && node.naturalWidth === 0)
                  setAvatarOk(false);
              }}
              alt=""
              width={64}
              height={64}
              loading="lazy"
              onError={() => setAvatarOk(false)}
              className="size-full object-cover"
            />
          ) : (
            <span className="grid size-full place-items-center text-[#84ba64]">
              <GitBranch aria-hidden="true" className="size-7" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-xl font-semibold tracking-tight text-white">
            {analytics.profile?.name || username}
          </h3>
          <p className="font-mono text-sm text-[#84ba64]">@{username}</p>
          {analytics.profile?.bio && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#c9d1d9]">
              {analytics.profile.bio}
            </p>
          )}
        </div>
        <ActionLink
          href={`https://github.com/${username}`}
          icon={GitBranch}
          variant="outline"
        >
          View on GitHub
        </ActionLink>
      </div>

      <ul
        aria-label="All-time GitHub stats"
        className="flex flex-wrap gap-2 px-5 pb-5 sm:px-6"
      >
        {[
          {
            Icon: FolderGit2,
            value: analytics.profile?.public_repos,
            label: "repositories",
          },
          {
            Icon: Users,
            value: analytics.profile?.followers,
            label: "followers",
          },
          { Icon: Star, value: stars, label: "stars" },
          { Icon: GitFork, value: forks, label: "forks" },
        ].map(({ Icon, value, label }) => (
          <li
            key={label}
            className="inline-flex items-center gap-2 rounded-md border border-[#2f3846] bg-[#111824] px-2.5 py-1.5 text-sm text-[#c9d1d9]"
          >
            <Icon aria-hidden="true" className="size-4 text-[#84ba64]" />
            <span className="font-mono font-semibold tabular-nums text-white">
              {value == null ? "—" : value.toLocaleString()}
            </span>
            {label}
          </li>
        ))}
        {analytics.profile && (
          <li className="inline-flex items-center gap-2 rounded-md border border-[#2f3846] bg-[#111824] px-2.5 py-1.5 text-sm text-[#c9d1d9]">
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-[#84ba64]"
            />
            on GitHub since{" "}
            <span className="font-mono font-semibold text-white">
              {firstYear}
            </span>
          </li>
        )}
      </ul>

      {/* Terminal line */}
      <div className="border-t border-[#232b38] bg-[#0d121c] px-5 py-3 font-mono text-[13px] leading-6 sm:px-6">
        <p className="min-w-0 overflow-x-auto whitespace-nowrap text-[#d5dce6] [scrollbar-width:none]">
          <span className="select-none text-[#84ba64]">$ </span>
          <span className="text-[#7dc8f5]">git</span> log --author=
          <span className="text-[#a8d89a]">{username}</span> --since=
          <span className="text-[#f5b97a]">{year}-01-01</span> --until=
          <span className="text-[#f5b97a]">{year}-12-31</span>
        </p>
        <p
          aria-live="polite"
          className={error ? "text-[#f28b82]" : "text-[#9aa4b2]"}
        >
          → {statusLine}
        </p>
      </div>

      {/* Tabs + controls */}
      <div className="flex min-w-0 flex-col border-t border-[#232b38] px-5 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-4">
        <div
          role="tablist"
          aria-label="GitHub views"
          className="flex min-w-0 gap-6 overflow-x-auto [scrollbar-width:none]"
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            const i = tabs.findIndex((t) => t.key === tab);
            const next =
              tabs[
                (i + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
                  tabs.length
              ];
            setTab(next.key);
            document.getElementById(`${tabsId}-${next.key}`)?.focus();
          }}
        >
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              id={`${tabsId}-${key}`}
              type="button"
              role="tab"
              aria-selected={tab === key}
              aria-controls={`${tabsId}-panel`}
              tabIndex={tab === key ? 0 : -1}
              onClick={() => setTab(key)}
              className={tabClass(tab === key)}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              {label}
              {tab === key && <TabUnderline />}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 pb-3 md:pb-0">
          <label htmlFor={`${tabsId}-year`} className="sr-only">
            Activity year
          </label>
          <div className="relative">
            <select
              id={`${tabsId}-year`}
              value={year}
              onChange={(e) => {
                setYear(Number(e.target.value));
                setSelectedDate(null);
                setHoveredDate(null);
              }}
              className={`min-h-10 appearance-none rounded-md border border-[#2f3846] bg-[#111824] py-1.5 pl-3 pr-9 font-mono text-sm text-white hover:border-[#4a5566] ${focus}`}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-[#aab4c3]"
            />
          </div>
          <button
            type="button"
            onClick={retry}
            aria-label="Refresh GitHub data"
            className={`grid size-10 place-items-center rounded-md border border-[#2f3846] bg-[#111824] text-[#e6edf3] transition-colors hover:border-[#4a5566] hover:bg-[#161d28] ${focus}`}
          >
            <RefreshCw aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      {/* Tab panels */}
      <div
        id={`${tabsId}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabsId}-${tab}`}
        className="border-t border-[#232b38] p-5 sm:p-6"
      >
        {tab === "contributions" &&
          (loading ? (
            loader
          ) : error ? (
            failure
          ) : !days.length ? (
            empty
          ) : (
            <>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-semibold text-white">
                  Daily contributions · {year}
                </h4>
                {inspectedDay && (
                  <p
                    aria-live="polite"
                    className="font-mono text-xs text-[#aab4c3]"
                  >
                    <span className="font-semibold text-[#84ba64]">
                      {inspectedDay.count}
                    </span>{" "}
                    on {prettyDate(inspectedDay.date)}
                  </p>
                )}
              </div>
              <div className="mt-4 min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-md border border-[#232b38] bg-[#0d121c] p-3 sm:p-4">
                <div
                  className="flex w-max gap-1 p-1"
                  role="group"
                  aria-label="Daily GitHub contributions; use arrow keys to navigate"
                >
                  <div
                    aria-hidden="true"
                    className="grid shrink-0 grid-rows-[repeat(7,14px)] items-center gap-1 pr-2 font-mono text-[10px] leading-none text-[#9aa4b2]"
                  >
                    <span /> <span>Mon</span> <span /> <span>Wed</span> <span />{" "}
                    <span>Fri</span> <span />
                  </div>
                  {weeks.map((week, weekIndex) => (
                    <div
                      key={weekIndex}
                      className="flex w-3.5 shrink-0 flex-col gap-1"
                    >
                      {week.map((day, dayIndex) =>
                        day ? (
                          <button
                            key={day.date}
                            ref={(node) => {
                              if (node) cellRefs.current.set(day.date, node);
                              else cellRefs.current.delete(day.date);
                            }}
                            type="button"
                            tabIndex={selectedDay?.date === day.date ? 0 : -1}
                            onMouseEnter={() => setHoveredDate(day.date)}
                            onMouseLeave={() => setHoveredDate(null)}
                            onFocus={() => setSelectedDate(day.date)}
                            onClick={() => setSelectedDate(day.date)}
                            onKeyDown={(event) => handleGraphKey(event, day)}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            title={`${day.count} contributions on ${day.date}`}
                            className={`aspect-square w-full cursor-pointer rounded-[3px] hover:ring-1 hover:ring-[#c2e4b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#84ba64] ${levelColors[day.level] ?? levelColors[0]} ${selectedDay?.date === day.date ? "ring-1 ring-white/80" : ""}`}
                          />
                        ) : (
                          <span
                            key={`empty-${dayIndex}`}
                            aria-hidden="true"
                            className="aspect-square w-full"
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs leading-relaxed text-[#aab4c3]">
                <span>
                  Hover or tap a day to inspect it. Scroll sideways on small
                  screens.
                </span>
                <div
                  className="flex shrink-0 items-center gap-1.5 font-mono"
                  aria-label="Contribution intensity, less to more"
                >
                  <span>less</span>
                  {([0, 1, 2, 3, 4] as const).map((level) => (
                    <span
                      key={level}
                      aria-hidden="true"
                      className={`size-3.5 rounded-[3px] ${levelColors[level]}`}
                    />
                  ))}
                  <span>more</span>
                </div>
              </div>

              <h4 className={`mt-8 text-[#9aa4b2] ${eyebrow}`}>In {year}</h4>
              <dl className="mt-3 grid min-w-0 grid-cols-1 gap-px overflow-hidden rounded-md border border-[#232b38] bg-[#232b38] min-[420px]:grid-cols-2 lg:grid-cols-4">
                {yearStats.map(({ label, value, Icon, unit }) => (
                  <div
                    key={label}
                    className="flex min-w-0 flex-col-reverse bg-[#111824] p-4"
                  >
                    <dt className="mt-1 flex items-center gap-1.5 text-sm text-[#aab4c3]">
                      <Icon
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-[#84ba64]"
                      />
                      {label}
                    </dt>
                    <dd className="font-mono text-2xl font-semibold tabular-nums text-white">
                      {value == null ? "—" : value.toLocaleString()}
                      {value != null && unit && (
                        <span className="ml-1.5 text-xs font-medium text-[#9aa4b2]">
                          {unit}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ))}

        {tab === "tree" &&
          (loading ? (
            loader
          ) : error ? (
            failure
          ) : !days.length ? (
            empty
          ) : (
            <>
              <div className="mb-4 flex min-w-0 flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-lg font-semibold text-white">
                  Commit tree · {year}
                </h4>
                <p
                  aria-live="polite"
                  className="font-mono text-xs text-[#aab4c3]"
                >
                  {selectedDate && inspectedDay
                    ? `selected ${prettyDate(inspectedDay.date)} · ${inspectedDay.count} contributions`
                    : "select a month"}
                </p>
              </div>
              <CommitTree
                username={username}
                year={year}
                months={months}
                selectedDate={selectedDate}
                onSelect={(date) => {
                  setHoveredDate(null);
                  setSelectedDate(date);
                }}
              />
            </>
          ))}

        {tab === "repos" &&
          (analytics.repos ? (
            <RepositoryInsights repos={analytics.repos} />
          ) : analytics.warning ? (
            failure
          ) : (
            loader
          ))}
      </div>

      {/* Footer */}
      <div className="border-t border-[#232b38] px-5 py-3 text-xs leading-relaxed text-[#9aa4b2] sm:px-6">
        <p>
          Public data only. Indexed commits count GitHub search results on
          default branches, not every commit; contributions also include
          non-commit activity. A dash means unavailable or still loading.
        </p>
        {analytics.warning && (
          <p role="status" className="mt-1.5 text-[#f5b97a]">
            Some GitHub statistics could not be retrieved (network, search
            coverage or rate limit). Use refresh to retry.
          </p>
        )}
      </div>
    </div>
  );
}

/* ── WATCHLIST: TICKETS ────────────────────────────────── */
const filters = ["All", "Anime", "Series", "Movie"] as const;
type WatchFilter = (typeof filters)[number];

const CATEGORY_STYLE: Record<
  WatchItem["category"],
  { Icon: React.ElementType; text: string; stub: string; plural: string }
> = {
  Anime: {
    Icon: Film,
    text: "text-[#99cc7d]",
    stub: "bg-[#417e38]/15",
    plural: "Anime",
  },
  Series: {
    Icon: Tv,
    text: "text-[#9cc8f5]",
    stub: "bg-[#0b4a80]/25",
    plural: "Series",
  },
  Movie: {
    Icon: Clapperboard,
    text: "text-[#f5c48f]",
    stub: "bg-[#8a5a1c]/20",
    plural: "Movies",
  },
};

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function TicketCard({
  item,
  number,
  picked,
  id,
}: {
  item: WatchItem;
  number: number;
  picked: boolean;
  id: string;
}) {
  const style = CATEGORY_STYLE[item.category];
  const Icon = style.Icon;
  return (
    <li
      id={id}
      className={`relative flex min-w-0 scroll-mt-28 overflow-hidden rounded-lg border bg-[#111824] ${
        picked
          ? "border-[#84ba64] shadow-[0_0_0_3px_rgba(95,160,78,0.25)]"
          : "border-[#232b38]"
      }`}
    >
      {/* Stub */}
      <div
        className={`flex w-16 shrink-0 flex-col items-center justify-center gap-1 border-r border-dashed border-[#3a4555] py-4 ${style.stub} ${style.text}`}
      >
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
        <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
          No.
        </span>
        <span className="font-mono text-sm font-semibold tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
      </div>
      {/* Perforation notches */}
      <span
        aria-hidden="true"
        className="absolute -top-2 left-16 size-4 -translate-x-1/2 rounded-full border border-[#232b38] bg-[#0a0e15]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 left-16 size-4 -translate-x-1/2 rounded-full border border-[#232b38] bg-[#0a0e15]"
      />
      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 px-4 py-3.5">
        <p
          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${style.text}`}
        >
          Admit one · {item.category}
        </p>
        <p className="text-base font-semibold leading-snug text-white [overflow-wrap:anywhere]">
          {item.title}
        </p>
        {picked && (
          <span className="inline-flex w-fit items-center gap-1 rounded-md border border-[#3e7a35] bg-[#417e38]/20 px-2 py-0.5 font-mono text-[11px] font-medium text-[#c2e4b0]">
            <Shuffle aria-hidden="true" className="size-3" />
            Tonight&apos;s pick
          </span>
        )}
      </div>
    </li>
  );
}

function TicketRow({
  item,
  number,
  picked,
  id,
}: {
  item: WatchItem;
  number: number;
  picked: boolean;
  id: string;
}) {
  const style = CATEGORY_STYLE[item.category];
  return (
    <li
      id={id}
      className={`grid min-w-0 scroll-mt-28 grid-cols-[2.25rem_4.75rem_minmax(0,1fr)] items-center gap-2 px-3 py-2.5 ${
        picked ? "bg-[#417e38]/15 ring-1 ring-inset ring-[#3e7a35]" : ""
      }`}
    >
      <span className="font-mono text-xs tabular-nums text-[#9aa4b2]">
        {String(number).padStart(2, "0")}
      </span>
      <span className={`font-mono text-xs ${style.text}`}>
        [{item.category.toLowerCase()}]
      </span>
      <span className="min-w-0 text-base font-medium text-white [overflow-wrap:anywhere]">
        {item.title}
        {picked && (
          <span className="ml-2 font-mono text-xs text-[#84ba64]">
            ← tonight&apos;s pick
          </span>
        )}
      </span>
    </li>
  );
}

/* ── EXPLORE PAGE ───────────────────────────────────────── */
export default function RandomStuffPage() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [watchMenuOpen, setWatchMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<WatchFilter>("All");
  const [bannerOk, setBannerOk] = useState(true);
  const [pick, setPick] = useState<WatchItem | null>(null);
  const watchlistId = useId();
  const searchId = useId();
  const [watchSearch, setWatchSearch] = useState("");
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  useEffect(
    () => () => {
      if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    },
    [],
  );

  // Scroll the picked ticket into view once it is rendered.
  useEffect(() => {
    if (!pick) return;
    const frame = requestAnimationFrame(() => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document
        .getElementById(`${watchlistId}-${slug(pick.title)}`)
        ?.scrollIntoView({
          block: "center",
          behavior: reduce ? "auto" : "smooth",
        });
    });
    return () => cancelAnimationFrame(frame);
  }, [pick, watchlistId]);

  async function handleCopyDiscord() {
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(RANDOM_CONFIG.discord.username);
      setCopyStatus("copied");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("failed");
    }
  }

  const counts: Record<WatchFilter, number> = {
    All: RANDOM_CONFIG.watchlist.length,
    Anime: RANDOM_CONFIG.watchlist.filter((item) => item.category === "Anime")
      .length,
    Series: RANDOM_CONFIG.watchlist.filter((item) => item.category === "Series")
      .length,
    Movie: RANDOM_CONFIG.watchlist.filter((item) => item.category === "Movie")
      .length,
  };
  const query = watchSearch.trim().toLowerCase();
  const filteredWatchlist = RANDOM_CONFIG.watchlist.filter(
    (item) =>
      (selectedFilter === "All" || item.category === selectedFilter) &&
      item.title.toLowerCase().includes(query),
  );

  function pickSomething() {
    const pool = filteredWatchlist.length
      ? filteredWatchlist
      : RANDOM_CONFIG.watchlist;
    const options =
      pool.length > 1 ? pool.filter((item) => item !== pick) : pool;
    const next = options[Math.floor(Math.random() * options.length)];
    if (!filteredWatchlist.includes(next)) {
      setSelectedFilter("All");
      setWatchSearch("");
    }
    setWatchMenuOpen(true);
    setPick(next);
  }

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-[#0d121c] text-[#c9d1d9] antialiased scheme-dark selection:bg-[#417e38] selection:text-white">
      {/* Hero */}
      <header className="relative isolate">
        <HexBackdrop />
        <div className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="min-w-0 text-center lg:text-left">
            <p
              className={`inline-flex items-center gap-2 text-[#84ba64] ${eyebrow}`}
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-[#84ba64]"
              />
              Off-the-clock &amp; logs
            </p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-white [overflow-wrap:anywhere] sm:text-6xl">
              Random Stuff<span className="text-[#84ba64]">.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[60ch] text-lg leading-8 text-[#c9d1d9] lg:mx-0">
              A corner of the internet for things outside my resume — GitHub
              activity and contribution streaks, where to ping me on Discord,
              and a running log of every anime, series, and movie I have
              watched.
            </p>
          </div>

          {/* Discord card, styled like a code panel */}
          <aside
            aria-label="Discord"
            className={`${panel} mx-auto w-full max-w-lg lg:max-w-none`}
          >
            <div className="flex items-center border-b border-[#232b38] px-4">
              <span className="relative inline-flex items-center gap-2 py-3 text-sm font-semibold text-[#84ba64]">
                <Hash aria-hidden="true" className="size-4" strokeWidth={2.3} />
                Discord
                <TabUnderline />
              </span>
            </div>
            <dl className="px-4 py-4 font-mono text-[13px] leading-7">
              <div className="flex min-w-0 gap-3">
                <dt className="w-20 shrink-0 text-[#7f8ba0]">name</dt>
                <dd className="min-w-0 text-[#a8d89a] [overflow-wrap:anywhere]">
                  &quot;{RANDOM_CONFIG.discord.displayTag}&quot;
                </dd>
              </div>
              <div className="flex min-w-0 gap-3">
                <dt className="w-20 shrink-0 text-[#7f8ba0]">id</dt>
                <dd className="min-w-0 select-all text-[#a8d89a] [overflow-wrap:anywhere]">
                  &quot;{RANDOM_CONFIG.discord.username}&quot;
                </dd>
              </div>
            </dl>
            <div className="grid min-w-0 grid-cols-1 gap-2.5 border-t border-[#232b38] p-4 min-[380px]:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyDiscord}
                className={`${buttonBase} ${lightButton} w-full cursor-pointer`}
              >
                {copyStatus === "copied" ? (
                  <Check aria-hidden="true" className="size-4 shrink-0" />
                ) : (
                  <Copy aria-hidden="true" className="size-4 shrink-0" />
                )}
                {copyStatus === "copied" ? "Copied!" : "Copy ID"}
              </button>
              <ActionLink
                href={RANDOM_CONFIG.discord.inviteOrProfileUrl}
                icon={Hash}
                variant="outline"
              >
                Open Discord
              </ActionLink>
            </div>
            <p role="status" className="sr-only">
              {copyStatus === "copied" ? "Discord ID copied." : ""}
            </p>
            {copyStatus === "failed" && (
              <p
                role="status"
                className="border-t border-[#232b38] px-4 py-3 text-sm leading-relaxed text-[#c9d1d9]"
              >
                Copy unavailable. Select the ID above to copy it manually.
              </p>
            )}
          </aside>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl min-w-0 px-4 pb-10 sm:px-6 lg:px-8">
        {/* Reads + Spotify */}
        <div className="grid min-w-0 items-stretch gap-12 border-t border-[#1f2733] py-16 sm:py-20 lg:grid-cols-2 lg:gap-8">
          <section
            aria-labelledby="articles-heading"
            className="flex min-w-0 flex-col"
          >
            <SectionHeading
              title="Blogs & Articles I Follow"
              id="articles-heading"
              icon={BookOpen}
              eyebrow="Favourite reads"
              paired
            />
            <div
              className={`${surface} flex flex-1 flex-col p-5 sm:p-6 lg:p-7`}
            >
              <div className="divide-y divide-[#232b38]">
                <ResourceRow
                  title="WhatsApp (Beta Version) Blogs for Android"
                  href="https://wabetainfo.com/"
                />
                <ResourceRow
                  title="Amazon Web Services Documentation & Blogs"
                  href="https://aws.amazon.com/blogs/"
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="spotify-heading"
            className="flex min-w-0 flex-col"
          >
            <SectionHeading
              title="Spotify Playlist"
              id="spotify-heading"
              icon={Music2}
              eyebrow="On repeat"
              paired
            />
            <div
              className={`${surface} flex flex-1 flex-col p-5 sm:p-6 lg:p-7`}
            >
              <ResourceRow
                title="Doodle dev"
                description="A playlist I put together with songs I can listen to on repeat without getting bored, whether I’m relaxing or working in VS Code."
                href="https://open.spotify.com/playlist/09MVJaYJ7dRtdabwvPQSVs?si=9b4ab54c8b2d49fa&pt=58ee1a6ad8ddb9a8bddf60e5ce72dc9f"
                action="Open Spotify"
              />
            </div>
          </section>
        </div>

        {/* GitHub */}
        <section
          aria-labelledby="github-heading"
          className="min-w-0 border-t border-[#1f2733] py-16 sm:py-20"
        >
          <SectionHeading
            title="GitHub Activity"
            id="github-heading"
            icon={GitCommit}
            eyebrow="Development log"
          />
          <GitHubActivity username={RANDOM_CONFIG.githubUsername} />
        </section>

        {/* Watchlist */}
        <section
          aria-labelledby="watchlist-heading"
          className="min-w-0 border-t border-[#1f2733] py-16 sm:py-20"
        >
          <SectionHeading
            title="Watchlist Archive"
            id="watchlist-heading"
            icon={Film}
            eyebrow="Off the clock"
          />
          <div className="grid min-w-0 items-stretch gap-8 md:grid-cols-2 lg:gap-10">
            <div className="flex min-w-0 flex-col">
              <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white">
                My Recommendations to Watch
              </h3>
              <p className="mt-3 max-w-[60ch] text-base leading-7 text-[#c9d1d9]">
                A curated collection of movies and shows that I believe everyone
                should watch at least once.
              </p>

              {/* Category counters as mini ticket stubs */}
              <dl className="my-7 grid grid-cols-3 gap-3">
                {(["Anime", "Series", "Movie"] as const).map((category) => {
                  const style = CATEGORY_STYLE[category];
                  return (
                    <div
                      key={category}
                      className={`relative flex min-w-0 flex-col-reverse items-center gap-1 overflow-hidden rounded-lg border border-[#232b38] px-2 py-4 text-center ${style.stub}`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-2 top-1/2 size-4 -translate-y-1/2 rounded-full border border-[#232b38] bg-[#0d121c]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 top-1/2 size-4 -translate-y-1/2 rounded-full border border-[#232b38] bg-[#0d121c]"
                      />
                      <dt
                        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${style.text}`}
                      >
                        {style.plural}
                      </dt>
                      <dd className="font-mono text-3xl font-semibold tabular-nums text-white">
                        {String(counts[category]).padStart(2, "0")}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-auto grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  aria-expanded={watchMenuOpen}
                  aria-controls={watchlistId}
                  onClick={() => setWatchMenuOpen((previous) => !previous)}
                  className={`${buttonBase} ${lightButton} w-full cursor-pointer`}
                >
                  <span>
                    {watchMenuOpen ? "Hide watchlist" : "View watchlist"} (
                    {counts.All})
                  </span>
                  {watchMenuOpen ? (
                    <ChevronUp aria-hidden="true" className="size-4 shrink-0" />
                  ) : (
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={pickSomething}
                  className={`${buttonBase} ${outlineButton} w-full cursor-pointer`}
                >
                  <Shuffle aria-hidden="true" className="size-4 shrink-0" />
                  Pick for me
                </button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-sm text-[#aab4c3]"
              >
                {pick ? (
                  <>
                    Tonight&apos;s pick:{" "}
                    <strong className="font-semibold text-white">
                      {pick.title}
                    </strong>{" "}
                    <span className="font-mono text-xs">
                      ({pick.category.toLowerCase()})
                    </span>
                  </>
                ) : null}
              </p>
            </div>

            {/* Poster frame, like the screenshot frames on the home page */}
            <figure className={`${panel} flex flex-col`}>
              <div className="flex items-center border-b border-[#232b38] px-4">
                <span className="relative inline-flex items-center gap-2 py-3 text-sm font-semibold text-[#84ba64]">
                  <Clapperboard aria-hidden="true" className="size-4" />
                  Now showing
                  <TabUnderline />
                </span>
              </div>
              <div className="relative isolate min-h-56 flex-1 bg-[#0d121c] sm:min-h-64">
                {bannerOk ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={RANDOM_CONFIG.watchBanner.image}
                    ref={(node) => {
                      // The image can fail before hydration attaches onError.
                      if (node?.complete && node.naturalWidth === 0)
                        setBannerOk(false);
                    }}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setBannerOk(false)}
                    className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 grid place-items-center"
                  >
                    <Film
                      className="size-14 text-[#2f3846]"
                      strokeWidth={1.25}
                    />
                  </div>
                )}
              </div>
              <figcaption className="border-t border-[#232b38] px-4 py-3">
                <p className="text-sm text-[#c9d1d9]">
                  {RANDOM_CONFIG.watchBanner.subtitle}
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-xl font-semibold tracking-tight text-white">
                    {counts.All} titles logged
                  </span>
                  <span className="font-mono text-xs text-[#9aa4b2]">
                    {counts.Anime} anime · {counts.Series} series ·{" "}
                    {counts.Movie} movies
                  </span>
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Watchlist panel */}
          <div
            id={watchlistId}
            hidden={!watchMenuOpen}
            className={`${panel} mt-8`}
          >
            <div className="flex min-w-0 flex-col border-b border-[#232b38] px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
              <div
                role="group"
                aria-label="Filter watchlist"
                className="flex min-w-0 gap-6 overflow-x-auto [scrollbar-width:none]"
              >
                {filters.map((filter) => {
                  const active = selectedFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFilter(filter)}
                      className={tabClass(active)}
                    >
                      {filter === "Movie" ? "Movies" : filter}
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${active ? "text-[#84ba64]" : "text-[#9aa4b2]"}`}
                      >
                        {counts[filter]}
                      </span>
                      {active && <TabUnderline />}
                    </button>
                  );
                })}
              </div>
              <div
                role="group"
                aria-label="Watchlist layout"
                className="flex gap-1 pb-3 sm:pb-0"
              >
                {(
                  [
                    { key: "grid", label: "Tickets", Icon: LayoutGrid },
                    { key: "list", label: "List", Icon: List },
                  ] as const
                ).map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={layout === key}
                    onClick={() => setLayout(key)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 text-sm font-medium transition-colors ${focus} ${
                      layout === key
                        ? "border-[#3e7a35] bg-[#417e38]/20 text-white"
                        : "border-transparent text-[#c9d1d9] hover:bg-[#161d28] hover:text-white"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <label
                htmlFor={searchId}
                className={`mb-2 block text-[#9aa4b2] ${eyebrow}`}
              >
                Find a title
              </label>
              <div className="flex items-center gap-2 rounded-md border border-[#2f3846] bg-[#111824] px-3 focus-within:border-[#5fa04e] focus-within:ring-1 focus-within:ring-[#5fa04e]">
                <Search
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#9aa4b2]"
                />
                <input
                  id={searchId}
                  type="search"
                  value={watchSearch}
                  onChange={(e) => setWatchSearch(e.target.value)}
                  placeholder="Search the watchlist…"
                  autoComplete="off"
                  className="min-h-11 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-[#8591a3] [&::-webkit-search-cancel-button]:hidden"
                />
                {watchSearch && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setWatchSearch("")}
                    className={`grid size-9 shrink-0 place-items-center rounded-md text-[#c9d1d9] hover:bg-white/5 hover:text-white ${focus}`}
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                )}
              </div>
              <p
                aria-live="polite"
                className="mt-2 font-mono text-xs text-[#9aa4b2]"
              >
                showing {filteredWatchlist.length} of {counts.All} titles
              </p>

              {!filteredWatchlist.length && (
                <p className="py-10 text-center text-[#c9d1d9]">
                  No matching titles.
                </p>
              )}

              <div className="mt-5 space-y-8">
                {(["Anime", "Series", "Movie"] as const).map((category) => {
                  const items = filteredWatchlist.filter(
                    (item) => item.category === category,
                  );
                  if (!items.length) return null;
                  const style = CATEGORY_STYLE[category];
                  const Icon = style.Icon;
                  return (
                    <section key={category} aria-label={style.plural}>
                      <h4 className="mb-3 flex items-center gap-2 border-b border-[#232b38] pb-2 text-base font-semibold text-white">
                        <Icon
                          aria-hidden="true"
                          className={`size-4 ${style.text}`}
                        />
                        {style.plural}
                        <span className="ml-auto rounded-md border border-[#2f3846] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[#aab4c3]">
                          {items.length}
                        </span>
                      </h4>
                      {layout === "grid" ? (
                        <ul className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                          {items.map((item, index) => (
                            <TicketCard
                              key={item.title}
                              id={`${watchlistId}-${slug(item.title)}`}
                              item={item}
                              number={index + 1}
                              picked={pick === item}
                            />
                          ))}
                        </ul>
                      ) : (
                        <ul className="min-w-0 divide-y divide-[#232b38] rounded-md border border-[#232b38] bg-[#0d121c]">
                          {items.map((item, index) => (
                            <TicketRow
                              key={item.title}
                              id={`${watchlistId}-${slug(item.title)}`}
                              item={item}
                              number={index + 1}
                              picked={pick === item}
                            />
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1f2733] pt-6 text-sm leading-relaxed text-[#aab4c3]">
          <span className="font-semibold text-white">
            Kinshuk Jain © {new Date().getFullYear()}
          </span>
          <span className="font-mono text-xs text-[#9aa4b2]">
            Hand-coded · No templates
          </span>
        </footer>
      </main>
    </div>
  );
}

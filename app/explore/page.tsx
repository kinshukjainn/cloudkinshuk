"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ChevronsRight,
  GitCommit,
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
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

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
    {
      title: "Attack on Titan",
      category: "Anime",
    },
    { title: "Death Note", category: "Anime" },
    {
      title: "Chainsaw Man",
      category: "Anime",
    },
    {
      title: "Jojos Bizare adventure",
      category: "Anime",
    },
    {
      title: "Jujutsu Kaisen",
      category: "Anime",
    },
    {
      title: "Demon Slayer(all Parts)",
      category: "Anime",
    },
    {
      title: "Fullmetal Alchemist: Brotherhood",
      category: "Anime",
    },
    {
      title: "My hero Academia",
      category: "Anime",
    },

    // Series
    {
      title: "Special Ops",
      category: "Series",
    },
    { title: "Asur", category: "Series" },
    {
      title: "Pritam and Pedro",
      category: "Series",
    },
    {
      title: "Squid Game",
      category: "Series",
    },
    {
      title: "Mirzapur",
      category: "Series",
    },
    {
      title: "The Railway Men",
      category: "Series",
    },
    {
      title: "Mumbai Diaries 26/11",
      category: "Series",
    },
    {
      title: "Scam 1992",
      category: "Series",
    },
    {
      title: "Panchayat",
      category: "Series",
    },

    // Movies
    { title: "Oppenhiemer", category: "Movie" },
    { title: "Oddesey", category: "Movie" },
    {
      title: "The Substance",
      category: "Movie",
    },
    { title: "Dune", category: "Movie" },
    {
      title: "Dune part -2 ",
      category: "Movie",
    },
    {
      title: "Saiyaara",
      category: "Movie",
    },
    {
      title: "Chaava",
      category: "Movie",
    },
    {
      title: "Avengers : Endgame",
      category: "Movie",
    },
    {
      title: "Avengers : Infinity war",
      category: "Movie",
    },
    {
      title: "Ant-man and the wasp Quantamania",
      category: "Movie",
    },
    {
      title: "Spider Man: Brand new Day",
      category: "Movie",
    },
    {
      title: "Dhurandhar",
      category: "Movie",
    },
    {
      title: "Dhurandhar: The Revenge",
      category: "Movie",
    },
  ] as WatchItem[],
};

/* ── SHARED COMPONENTS ──────────────────────────────────── */

/* Shared Tailwind classes — no custom CSS variables. */
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff]";
const surface = "min-w-0 rounded-lg border border-[#292929] bg-[#101010]";
const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-center text-sm font-medium leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;
const darkButton = "text-[#b1d5ff] hover:bg-[#1b2636] hover:text-white";
const lightButton =
  "border border-[#315c88] bg-[#164777] text-white hover:bg-[#205b93]";
const iconSurface =
  "grid shrink-0 place-items-center rounded-md bg-[#172235] text-[#b1d5ff]";

function SectionHeading({
  title,
  id,
  icon: Icon,
  eyebrow,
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
      className={`mb-4 text-left sm:mb-5 ${paired ? "lg:flex lg:min-h-[80px] lg:flex-col lg:justify-end" : ""}`}
    >
      <p className="mb-2 flex items-center gap-2 text-sm font-medium text-neutral-200">
        <Icon aria-hidden="true" className="size-4 shrink-0 text-[#b1d5ff]" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="scroll-mt-32 text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-stone-50 [overflow-wrap:anywhere]"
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
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ElementType;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${buttonBase} ${darkButton} w-full justify-start sm:w-fit`}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.5} />
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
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
    <article className="grid min-w-0 gap-4 py-5 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,172px)] sm:items-center lg:grid-cols-1">
      <div className="flex min-w-0 items-start gap-3">
        <span className={`${iconSurface} size-10`}>
          <ChevronsRight
            aria-hidden="true"
            className="size-5"
            strokeWidth={2}
          />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-neutral-100 [overflow-wrap:anywhere]">
            {title}
          </h3>
          {description && (
            <p className="mt-2 max-w-[72ch] text-[15px] leading-[1.75] text-neutral-200 sm:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
      <ActionLink href={href}>{action}</ActionLink>
    </article>
  );
}

/* ── GITHUB ACTIVITY ────────────────────────────────────── */

const levelColors: Record<ContributionDay["level"], string> = {
  0: "bg-[#242424]",
  1: "bg-[#19395c]",
  2: "bg-[#255d93]",
  3: "bg-[#4189cf]",
  4: "bg-[#a5d0ff]",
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
function RepositoryInsights({ repos }: { repos: PublicRepo[] }) {
  const languageCounts = new Map<string, number>();
  for (const repo of repos)
    if (repo.language)
      languageCounts.set(
        repo.language,
        (languageCounts.get(repo.language) ?? 0) + 1,
      );
  const languages = [...languageCounts.entries()].sort((a, b) => b[1] - a[1]);
  const total = languages.reduce((n, [, count]) => n + count, 0);
  const recent = [...repos]
    .sort((a, b) => (b.pushed_at ?? "").localeCompare(a.pushed_at ?? ""))
    .slice(0, 5);
  return (
    <div className="mt-7 grid min-w-0 gap-6 border-t border-[#292929] pt-5 lg:grid-cols-2">
      <div className="min-w-0">
        <h4 className="text-lg font-semibold text-white">
          Repository languages
        </h4>
        <p className="mt-1 text-sm text-neutral-300">
          Primary language by repository, not lines of code.
        </p>
        <div className="mt-4 space-y-3">
          {languages.length ? (
            languages.slice(0, 8).map(([name, count]) => (
              <div key={name}>
                <div className="mb-1 flex justify-between gap-2 text-sm text-neutral-200">
                  <span className="min-w-0 break-words">{name}</span>
                  <span className="shrink-0 tabular-nums">
                    {count} · {Math.round((count / total) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-sm bg-[#272727]">
                  <div
                    className="h-full rounded-sm bg-[#548fcb]"
                    style={{ width: `${(count / total) * 100}%` }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-neutral-300">No language data.</p>
          )}
        </div>
      </div>
      <div className="min-w-0">
        <h4 className="text-lg font-semibold text-white">
          Recently pushed repositories
        </h4>
        <p className="mt-1 text-sm text-neutral-300">
          Latest public repository updates, not necessarily your own commits.
        </p>
        <div className="mt-3 divide-y divide-[#292929]">
          {recent.length ? (
            recent.map((r) => (
              <a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block min-w-0 py-3 ${focus}`}
              >
                <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-[#b1d5ff]">
                  <FolderGit2 className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                    {r.name}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0" />
                </div>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-neutral-300">
                  <span>{r.language ?? "No language"}</span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3" />
                    {r.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3" />
                    {r.forks_count}
                  </span>
                  {r.fork && <span>Fork</span>}
                  <span>{r.pushed_at?.slice(0, 10) ?? "No push date"}</span>
                </div>
              </a>
            ))
          ) : (
            <p className="py-3 text-sm text-neutral-300">
              No public repositories.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function GitHubCommitsGraph({ username }: { username: string }) {
  const [attempt, setAttempt] = useState(0);
  const [year, setYear] = useState(() => new Date().getFullYear());
  const requestKey = `${username}:${year}:${attempt}`;
  const analytics = useGitHubAnalytics(username, year, attempt);
  const reduced = useReducedMotion();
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
  const firstYear = analytics.profile
    ? Number(analytics.profile.created_at.slice(0, 4))
    : Math.max(2008, new Date().getFullYear() - 8);
  const years = Array.from(
    {
      length: Math.max(
        1,
        new Date().getFullYear() - Math.min(firstYear, year) + 1,
      ),
    },
    (_, i) => new Date().getFullYear() - i,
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
  const months = Array.from({ length: 12 }, (_, i) => ({
    name: new Intl.DateTimeFormat("en", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, i, 1))),
    days: days.filter((d) => Number(d.date.slice(5, 7)) === i + 1),
  })).map((m) => ({
    ...m,
    count: m.days.reduce((sum, d) => sum + d.count, 0),
  }));
  const maxMonth = Math.max(1, ...months.map((m) => m.count));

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

  return (
    <div className={`${surface} p-4 sm:p-6 lg:p-8`}>
      <div className="flex min-w-0 flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="flex min-w-0 items-center gap-2.5 text-lg font-semibold text-neutral-100">
            <GitCommit
              aria-hidden="true"
              className="size-5 shrink-0 text-[#b1d5ff]"
            />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              @{username}
            </span>
          </h3>
          <p
            aria-live="polite"
            className="mt-1 text-sm leading-relaxed text-neutral-200 sm:text-base"
          >
            {loading
              ? "Loading GitHub activity…"
              : error
                ? "GitHub activity is currently unavailable."
                : `${total.toLocaleString()} contributions in ${year}`}
          </p>
        </div>
        <div className="flex min-h-6 flex-wrap items-center gap-2 text-sm leading-relaxed text-neutral-300">
          {!loading && !error && days.length > 0 && inspectedDay && (
            <span aria-live="polite">
              <strong className="font-semibold text-neutral-200">
                {inspectedDay.count} contributions
              </strong>{" "}
              on {inspectedDay.date}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label
          htmlFor={`${username}-year`}
          className="text-sm font-medium text-neutral-200"
        >
          Activity year
        </label>
        <select
          id={`${username}-year`}
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
            setSelectedDate(null);
            setHoveredDate(null);
          }}
          className={`min-h-11 rounded-md border border-[#414141] bg-[#080808] px-3 text-sm text-white ${focus}`}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={retry}
          className={`${buttonBase} ${darkButton}`}
        >
          <RefreshCw className="size-4" /> Refresh
        </button>
      </div>
      <div className="mt-5 grid min-w-0 grid-cols-1 gap-px overflow-hidden rounded-md border border-[#292929] bg-[#292929] min-[420px]:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Public repositories",
            value: analytics.profile?.public_repos,
            Icon: FolderGit2,
          },
          {
            label: "Indexed commits · year",
            value: analytics.year?.commits,
            Icon: GitCommit,
          },
          {
            label: "Public PRs opened · year",
            value: analytics.year?.pulls,
            Icon: GitPullRequest,
          },
          {
            label: "Public issues opened · year",
            value: analytics.year?.issues,
            Icon: CircleDot,
          },
          {
            label: "Contributions · year",
            value: loading || error || !days.length ? null : total,
            Icon: Activity,
          },
          {
            label: "Active days · year",
            value: loading || error || !days.length ? null : activeDays,
            Icon: CalendarDays,
          },
          {
            label: "Longest streak · days",
            value: loading || error || !days.length ? null : longest,
            Icon: Activity,
          },
          {
            label: "Peak day · contributions",
            value: loading || error || !days.length ? null : peak?.count,
            Icon: Star,
          },
          {
            label: "Stars received · public repos",
            value: analytics.repos?.reduce((n, r) => n + r.stargazers_count, 0),
            Icon: Star,
          },
          {
            label: "Forks received · public repos",
            value: analytics.repos?.reduce((n, r) => n + r.forks_count, 0),
            Icon: GitFork,
          },
          {
            label: "Public repos created · year",
            value: analytics.repos?.filter((r) =>
              r.created_at.startsWith(`${year}-`),
            ).length,
            Icon: FolderGit2,
          },
          {
            label: "Followers · current",
            value: analytics.profile?.followers,
            Icon: Hash,
          },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="min-w-0 bg-[#0b0b0b] p-4">
            <Icon aria-hidden="true" className="mb-2 size-4 text-[#b1d5ff]" />
            <p className="text-2xl font-semibold tabular-nums text-white sm:text-3xl">
              {value == null ? "—" : value.toLocaleString()}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-200">
              {label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-neutral-300">
        Public data only. Indexed commits count GitHub search results on default
        branches, not every commit. Contributions also include non-commit
        activity. A dash means unavailable or loading; yearly values use the
        selected calendar year.
      </p>
      {analytics.warning && (
        <p role="status" className="mt-2 text-sm text-amber-200">
          Some GitHub statistics could not be retrieved (network, search
          coverage or rate limit). Refresh to retry.
        </p>
      )}
      {!loading && !error && days.length > 0 && (
        <motion.div
          initial={reduced ? false : { opacity: 0.8, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.24 }}
          className="mt-7 min-w-0 border-t border-[#292929] pt-5"
        >
          <h4 className="text-lg font-semibold text-white">
            Activity tree · {year}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-neutral-300">
            Each branch represents a month; its length shows contribution
            volume. Select a month to inspect its busiest day.
          </p>
          <div className="mt-4 grid min-w-0 gap-1 border-l-2 border-[#315c88] pl-3 sm:pl-5">
            {months.map((m) => (
              <button
                type="button"
                key={m.name}
                disabled={!m.days.length}
                onClick={() => {
                  const d = m.days.reduce(
                    (best, d) => (d.count > best.count ? d : best),
                    m.days[0],
                  );
                  setSelectedDate(d.date);
                  setHoveredDate(null);
                }}
                className={`group relative grid min-h-11 min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_3.5rem] items-center gap-2 rounded-sm px-2 text-left hover:bg-[#171717] disabled:opacity-50 ${focus}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-1/2 h-px w-3 bg-[#315c88] sm:-left-5 sm:w-5"
                />
                <span className="text-sm text-neutral-200">{m.name}</span>
                <span
                  className="flex h-2 items-center rounded-sm bg-[#222]"
                  aria-hidden="true"
                >
                  <span
                    className="relative block h-2 rounded-sm bg-[#548fcb]"
                    style={{ width: `${(m.count / maxMonth) * 100}%` }}
                  >
                    {m.count > 0 && (
                      <span className="absolute -right-1 -top-0.5 size-3 rounded-full bg-[#b1d5ff]" />
                    )}
                  </span>
                </span>
                <span className="text-right text-sm tabular-nums text-neutral-100">
                  {m.days.length ? m.count : "—"}
                </span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 text-sm text-neutral-200">
            {inspectedDay
              ? `${inspectedDay.date} · ${inspectedDay.count} contributions`
              : "Select a month or day to inspect activity."}
          </p>
        </motion.div>
      )}
      {analytics.repos && <RepositoryInsights repos={analytics.repos} />}
      {loading ? (
        <div
          role="status"
          className="grid min-h-44 place-items-center py-6 text-sm text-neutral-300"
        >
          <span className="flex items-center gap-3">
            <RefreshCw
              aria-hidden="true"
              className="size-5 shrink-0 text-[#b1d5ff]"
            />
            Fetching contributions…
          </span>
        </div>
      ) : error ? (
        <div className="flex min-h-44 flex-col items-center justify-center gap-4 py-6 text-center">
          <p className="text-sm leading-relaxed text-neutral-200">
            The contribution graph could not be loaded. Please try again.
          </p>
          <button
            type="button"
            onClick={retry}
            className={`${buttonBase} ${darkButton} cursor-pointer`}
          >
            <RefreshCw aria-hidden="true" className="size-4" /> Try again
          </button>
        </div>
      ) : days.length === 0 ? (
        <p className="py-12 text-center text-sm text-neutral-200">
          No contribution data was returned.
        </p>
      ) : (
        <>
          <div className="mt-5 min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-md border border-[#292929] bg-[#080808] p-3 sm:p-4">
            <div
              className="flex w-max gap-1 p-1"
              role="group"
              aria-label="Daily GitHub contributions; use arrow keys to navigate"
            >
              <div
                aria-hidden="true"
                className="grid shrink-0 grid-rows-[repeat(7,14px)] items-center gap-1 pr-2 text-[10px] leading-none text-neutral-300"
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
                        className={`aspect-square w-full cursor-pointer rounded-[2px] hover:ring-1 hover:ring-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#b1d5ff] ${levelColors[day.level] ?? levelColors[0]} ${selectedDay?.date === day.date ? "ring-1 ring-white/80" : ""}`}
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
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs leading-relaxed text-neutral-300 sm:text-sm">
            <span>
              Hover or tap a day to view activity. Scroll on smaller screens.
            </span>
            <div
              className="flex shrink-0 items-center gap-1.5"
              aria-label="Contribution intensity, less to more"
            >
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((level) => (
                <span
                  key={level}
                  aria-hidden="true"
                  className={`size-3.5 rounded-md ${levelColors[level]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}

      <div className="mt-6 border-t border-white/10 pt-5 sm:max-w-none">
        <div className="w-full sm:max-w-60">
          <ActionLink href={`https://github.com/${username}`}>
            View GitHub profile
          </ActionLink>
        </div>
      </div>
    </div>
  );
}

/* ── EXPLORE PAGE ───────────────────────────────────────── */

const filters = ["All", "Anime", "Series", "Movie"] as const;
type WatchFilter = (typeof filters)[number];

export default function RandomStuffPage() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [watchMenuOpen, setWatchMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<WatchFilter>("All");
  const [bannerOk, setBannerOk] = useState(true);
  const watchlistId = useId();
  const searchId = useId();
  const [watchSearch, setWatchSearch] = useState("");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const reduced = useReducedMotion();

  useEffect(
    () => () => {
      if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    },
    [],
  );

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
  const filteredWatchlist = RANDOM_CONFIG.watchlist.filter(
    (item) =>
      (selectedFilter === "All" || item.category === selectedFilter) &&
      item.title.toLowerCase().includes(watchSearch.trim().toLowerCase()),
  );

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark selection:bg-[#355b89] selection:text-white">
      <motion.header
        initial={reduced ? false : { opacity: 0.85, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.25 }}
        className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-7 px-4 pb-5 pt-8 sm:gap-10 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-10 lg:px-8 lg:pt-20 xl:px-12"
      >
        <div className="min-w-0 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-200">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-emerald-400"
            />
            Off-the-clock &amp; logs
          </div>
          <h1 className="mt-4 text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-none tracking-tighter text-neutral-50 [overflow-wrap:anywhere]">
            Random Stuff<span className="text-neutral-300">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[64ch] text-base leading-relaxed text-neutral-200 sm:text-lg lg:mx-0">
            A corner of the internet for things outside my resume — GitHub
            activity and contribution streaks, where to ping me on Discord, and
            a running log of every anime, series, and movie I have watched.
          </p>
        </div>

        <aside
          aria-label="Discord"
          className={`${surface} mx-auto w-full max-w-lg p-5 sm:p-6 lg:max-w-none`}
        >
          <p className="text-sm font-medium text-neutral-300">Discord</p>
          <div className="mt-3 flex min-w-0 items-center gap-2">
            <Hash
              aria-hidden="true"
              className="size-5 shrink-0 text-[#b1d5ff]"
              strokeWidth={2.3}
            />
            <h2 className="min-w-0 text-xl font-semibold leading-snug tracking-tight text-neutral-100 [overflow-wrap:anywhere]">
              {RANDOM_CONFIG.discord.displayTag}
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-200 [overflow-wrap:anywhere]">
            ID:{" "}
            <span className="select-all font-medium text-neutral-200">
              {RANDOM_CONFIG.discord.username}
            </span>
          </p>
          <div className="mt-5 grid min-w-0 grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyDiscord}
              className={`${buttonBase} ${lightButton} w-full cursor-pointer`}
            >
              {copyStatus === "copied" ? (
                <Check aria-hidden="true" className="size-5 shrink-0" />
              ) : (
                <Copy aria-hidden="true" className="size-5 shrink-0" />
              )}
              {copyStatus === "copied" ? "Copied!" : "Copy ID"}
            </button>
            <ActionLink href={RANDOM_CONFIG.discord.inviteOrProfileUrl}>
              Discord
            </ActionLink>
          </div>
          <p role="status" className="sr-only">
            {copyStatus === "copied" ? "Discord ID copied." : ""}
          </p>
          {copyStatus === "failed" && (
            <p
              role="status"
              className="mt-3 text-sm leading-relaxed text-neutral-200"
            >
              Copy unavailable. Select the ID above to copy it manually.
            </p>
          )}
        </aside>
      </motion.header>

      <main className="mx-auto w-full max-w-6xl min-w-0 px-4 pb-10 pt-8 sm:px-6 sm:pt-14 lg:px-8">
        <div className="space-y-12 sm:space-y-16">
          <div className="grid min-w-0 items-stretch gap-8 lg:grid-cols-2 lg:gap-5">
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
                className={`${surface} flex flex-1 flex-col p-4 sm:p-6 lg:p-7`}
              >
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4 text-sm font-medium text-neutral-300">
                  <BookOpen
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#b1d5ff]"
                  />
                  Favourite reads
                </div>
                <div className="mt-5 divide-y divide-white/10">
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
                className={`${surface} flex flex-1 flex-col p-4 sm:p-6 lg:p-7`}
              >
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4 text-sm font-medium text-neutral-300">
                  <Music2
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#b1d5ff]"
                  />
                  Public playlist
                </div>
                <div className="mt-5">
                  <ResourceRow
                    title="Doodle dev"
                    description="A playlist I put together with songs I can listen to on repeat without getting bored, whether I’m relaxing or working in VS Code."
                    href="https://open.spotify.com/playlist/09MVJaYJ7dRtdabwvPQSVs?si=9b4ab54c8b2d49fa&pt=58ee1a6ad8ddb9a8bddf60e5ce72dc9f"
                    action="Open Spotify"
                  />
                </div>
              </div>
            </section>
          </div>

          <section aria-labelledby="github-heading" className="min-w-0">
            <SectionHeading
              title="GitHub Activity"
              id="github-heading"
              icon={GitCommit}
              eyebrow="Development log"
            />
            <GitHubCommitsGraph username={RANDOM_CONFIG.githubUsername} />
          </section>

          <section aria-labelledby="watchlist-heading" className="min-w-0">
            <SectionHeading
              title="Watchlist Archive"
              id="watchlist-heading"
              icon={Film}
              eyebrow="Off the clock"
            />
            <div className="grid min-w-0 items-stretch gap-4 md:grid-cols-2 lg:gap-6">
              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-2.5 text-sm font-medium text-neutral-300">
                  <Film
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#b1d5ff]"
                  />
                  Anime, movies &amp; series
                </div>
                <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-neutral-100">
                  My Recommendations to Watch
                </h3>
                <p className="mt-3 max-w-[72ch] text-[15px] leading-[1.75] text-neutral-200 sm:text-base">
                  A curated collection of movies and shows that I believe
                  everyone should watch at least once.
                </p>
                <dl className="my-6 grid grid-cols-3 gap-2 border-y border-white/10 py-5 text-center sm:gap-4">
                  {(["Anime", "Series", "Movie"] as const).map((category) => (
                    <div
                      key={category}
                      className="flex min-w-0 flex-col-reverse gap-1"
                    >
                      <dt className="text-sm text-neutral-300">
                        {category === "Movie" ? "Movies" : category}
                      </dt>
                      <dd className="text-2xl font-semibold tabular-nums text-neutral-100 sm:text-3xl">
                        {counts[category]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  aria-expanded={watchMenuOpen}
                  aria-controls={watchlistId}
                  onClick={() => setWatchMenuOpen((previous) => !previous)}
                  className={`${buttonBase} ${lightButton} mt-auto w-full cursor-pointer`}
                >
                  <span>
                    {watchMenuOpen ? "Hide watchlist" : "View watchlist"} (
                    {counts.All} titles)
                  </span>
                  {watchMenuOpen ? (
                    <ChevronUp aria-hidden="true" className="size-5 shrink-0" />
                  ) : (
                    <ChevronDown
                      aria-hidden="true"
                      className="size-5 shrink-0"
                    />
                  )}
                </button>
              </div>

              {/* Keep the original banner; text has a dark backing for readability. */}
              <div className="relative isolate flex min-h-64 min-w-0 flex-col justify-end overflow-hidden rounded-lg bg-[#101010] sm:min-h-72">
                {bannerOk ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={RANDOM_CONFIG.watchBanner.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setBannerOk(false)}
                    className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 grid place-items-center bg-neutral-900"
                  >
                    <Film
                      className="size-16 text-neutral-600"
                      strokeWidth={1.25}
                    />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-black/20"
                />
                <div className="bg-[#080808]/95 p-4 sm:p-5">
                  <p className="text-sm font-medium text-neutral-200">
                    {RANDOM_CONFIG.watchBanner.subtitle}
                  </p>
                  <h3 className=" mt-2 text-2xl font-semibold leading-tight tracking-tight text-neutral-50 sm:text-2xl">
                    {counts.All} titles logged
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                    {counts.Anime} anime | {counts.Series} series |{" "}
                    {counts.Movie} movies
                  </p>
                </div>
              </div>
            </div>

            <div
              id={watchlistId}
              hidden={!watchMenuOpen}
              className={`${surface} mt-4 p-4 sm:mt-6 sm:p-6 lg:p-8`}
            >
              <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div
                  role="group"
                  aria-label="Filter watchlist"
                  className="flex min-w-0 flex-wrap gap-2"
                >
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={selectedFilter === filter}
                      onClick={() => setSelectedFilter(filter)}
                      className={`${buttonBase} cursor-pointer ${selectedFilter === filter ? lightButton : darkButton}`}
                    >
                      {filter === "Movie" ? "Movies" : filter} ({counts[filter]}
                      )
                    </button>
                  ))}
                </div>
                <p
                  aria-live="polite"
                  className="shrink-0 text-sm text-neutral-300"
                >
                  Showing {filteredWatchlist.length} entries
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={searchId}
                    className="mb-2 block text-sm font-medium text-neutral-200"
                  >
                    Find a title
                  </label>
                  <div className="flex items-center gap-2 rounded-md border border-[#414141] bg-[#080808] px-3 focus-within:border-[#b1d5ff]">
                    <Search className="size-4 shrink-0 text-neutral-300" />
                    <input
                      id={searchId}
                      type="search"
                      value={watchSearch}
                      onChange={(e) => setWatchSearch(e.target.value)}
                      placeholder="Search the watchlist…"
                      className="min-h-11 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-neutral-400"
                    />
                  </div>
                </div>
                <div
                  role="group"
                  aria-label="Watchlist layout"
                  className="flex gap-1"
                >
                  <button
                    type="button"
                    aria-pressed={layout === "grid"}
                    onClick={() => setLayout("grid")}
                    className={`${buttonBase} ${layout === "grid" ? lightButton : darkButton}`}
                  >
                    <LayoutGrid className="size-4" /> Grid
                  </button>
                  <button
                    type="button"
                    aria-pressed={layout === "list"}
                    onClick={() => setLayout("list")}
                    className={`${buttonBase} ${layout === "list" ? lightButton : darkButton}`}
                  >
                    <List className="size-4" /> List
                  </button>
                </div>
              </div>
              {!filteredWatchlist.length && (
                <p className="py-8 text-center text-neutral-300">
                  No matching titles.
                </p>
              )}
              <div className="mt-5 space-y-6">
                {(["Anime", "Series", "Movie"] as const).map((category) => {
                  const items = filteredWatchlist.filter(
                    (item) => item.category === category,
                  );
                  if (!items.length) return null;
                  const Icon =
                    category === "Anime"
                      ? Film
                      : category === "Series"
                        ? Tv
                        : Clapperboard;
                  const accent =
                    category === "Anime"
                      ? "text-[#c0b8ff] bg-[#25213a]"
                      : category === "Series"
                        ? "text-[#a7d9c8] bg-[#142c28]"
                        : "text-[#b1d5ff] bg-[#172235]";
                  return (
                    <section key={category} aria-label={category}>
                      <h4 className="mb-3 flex items-center gap-2 border-b border-[#292929] pb-2 text-base font-semibold text-white">
                        <Icon className="size-5 text-[#b1d5ff]" />
                        {category === "Movie" ? "Movies" : category}
                        <span className="ml-auto text-sm font-normal tabular-nums text-neutral-300">
                          {items.length}
                        </span>
                      </h4>
                      <ul
                        className={
                          layout === "grid"
                            ? "grid min-w-0 gap-2 sm:grid-cols-2 xl:grid-cols-3"
                            : "min-w-0 divide-y divide-[#292929]"
                        }
                      >
                        {items.map((item, index) => (
                          <motion.li
                            key={item.title}
                            initial={reduced ? false : { opacity: 0.8, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: reduced ? 0 : 0.18,
                              delay: reduced ? 0 : Math.min(index, 5) * 0.025,
                            }}
                            className={
                              layout === "grid"
                                ? "flex min-w-0 items-start gap-3 rounded-md border border-[#292929] bg-[#0b0b0b] p-3 sm:p-4"
                                : "flex min-w-0 items-center gap-3 py-3"
                            }
                          >
                            <span
                              className={`grid size-10 shrink-0 place-items-center rounded-md ${accent}`}
                            >
                              <Icon aria-hidden="true" className="size-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs tabular-nums text-neutral-300">
                                {String(index + 1).padStart(2, "0")} ·{" "}
                                {category}
                              </p>
                              <p className="mt-1 text-base font-medium leading-relaxed text-neutral-100 [overflow-wrap:anywhere]">
                                {item.title}
                              </p>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-neutral-300 sm:mt-24">
          <span>Kinshuk Jain © {new Date().getFullYear()}</span>
          <span>Hand-coded · No templates</span>
        </footer>
      </main>
    </div>
  );
}

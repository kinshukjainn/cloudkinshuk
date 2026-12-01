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
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100";

const surface =
  "min-w-0 rounded-[28px] border border-white/10 bg-neutral-900/40 backdrop-blur-xs shadow-[0_10px_40px_rgba(0,0,0,0.6),0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.08),inset_0_-4px_12px_rgba(0,0,0,0.3)] sm:rounded-[40px] lg:rounded-[48px]";

const buttonBase = `inline-flex min-h-11 min-w-0 max-w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-center text-sm font-semibold leading-snug transition-colors duration-150 motion-reduce:transition-none ${focus}`;

const darkButton =
  "border-white/15 bg-white/5 text-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.5),0_2px_4px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.12),inset_0_-3px_6px_rgba(0,0,0,0.35)] hover:border-white/30 hover:bg-white/10";

const lightButton =
  "border-white/30 bg-stone-100 text-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-3px_6px_rgba(0,0,0,0.12)] hover:bg-white";

const iconSurface =
  "grid shrink-0 place-items-center rounded-full border border-orange-300/25 bg-orange-400/10 text-orange-300 shadow-[0_4px_12px_rgba(0,0,0,0.35),inset_0_1px_2px_rgba(255,255,255,0.12),inset_0_-3px_6px_rgba(0,0,0,0.25)]";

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
      className={`mb-5 text-center sm:mb-8 ${paired ? "lg:flex lg:min-h-[112px] lg:flex-col lg:justify-end" : ""}`}
    >
      <p className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
        <Icon aria-hidden="true" className="size-4 shrink-0 text-orange-300" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="header-font scroll-mt-32 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-tight text-stone-50 [overflow-wrap:anywhere]"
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
      className={`${buttonBase} ${darkButton} w-full`}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.5} />
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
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
            <p className="mt-2 max-w-[72ch] text-[15px] leading-[1.75] text-neutral-300 sm:text-base">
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
  0: "bg-green-800",
  1: "bg-blue-900",
  2: "bg-[#ff9100]",
  3: "bg-white",
  4: "bg-gray-500",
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

function GitHubCommitsGraph({ username }: { username: string }) {
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${username}:${attempt}`;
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
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load GitHub activity");
        const data = await res.json();
        if (!Array.isArray(data.contributions)) {
          throw new Error("Invalid contribution data");
        }
        const contributions: ContributionDay[] = [...data.contributions].sort(
          (a, b) => a.date.localeCompare(b.date),
        );
        if (controller.signal.aborted) return;
        setResult({
          key: requestKey,
          days: contributions,
          total:
            data.total?.lastYear ??
            contributions.reduce((sum, day) => sum + day.count, 0),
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
  }, [username, requestKey]);

  function retry() {
    setSelectedDate(null);
    setHoveredDate(null);
    setAttempt((value) => value + 1);
  }

  const weeks = groupIntoWeeks(days);
  const inspectedDay = hoveredDay ?? selectedDay;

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
              className="size-5 shrink-0 text-orange-300"
            />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              @{username}
            </span>
          </h3>
          <p
            aria-live="polite"
            className="mt-1 text-sm leading-relaxed text-neutral-300 sm:text-base"
          >
            {loading
              ? "Loading GitHub activity…"
              : error
                ? "GitHub activity is currently unavailable."
                : `${total.toLocaleString()} contributions in the last year`}
          </p>
        </div>
        <div className="flex min-h-6 flex-wrap items-center gap-2 text-sm leading-relaxed text-neutral-400">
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

      {loading ? (
        <div
          role="status"
          className="grid min-h-44 place-items-center py-6 text-sm text-neutral-400"
        >
          <span className="flex items-center gap-3">
            <RefreshCw
              aria-hidden="true"
              className="size-5 shrink-0 text-orange-300"
            />
            Fetching contributions…
          </span>
        </div>
      ) : error ? (
        <div className="flex min-h-44 flex-col items-center justify-center gap-4 py-6 text-center">
          <p className="text-sm leading-relaxed text-neutral-300">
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
        <p className="py-12 text-center text-sm text-neutral-300">
          No contribution data was returned.
        </p>
      ) : (
        <>
          <div className="mt-5 min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-white/10 bg-black/35 p-3 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] sm:p-4">
            <div
              className="flex w-max gap-1 p-1"
              role="group"
              aria-label="Daily GitHub contributions; use arrow keys to navigate"
            >
              <div
                aria-hidden="true"
                className="grid shrink-0 grid-rows-[repeat(7,14px)] items-center gap-1 pr-2 text-[10px] leading-none text-neutral-400"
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
                        className={`aspect-square w-full cursor-pointer rounded-[6px] hover:ring-1 hover:ring-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-300 ${levelColors[day.level] ?? levelColors[0]} ${selectedDay?.date === day.date ? "ring-1 ring-white/80" : ""}`}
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
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs leading-relaxed text-neutral-400 sm:text-sm">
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
  const filteredWatchlist =
    selectedFilter === "All"
      ? RANDOM_CONFIG.watchlist
      : RANDOM_CONFIG.watchlist.filter(
          (item) => item.category === selectedFilter,
        );

  return (
    <div className="relative isolate min-h-screen min-w-0 bg-black text-neutral-100 antialiased scheme-dark selection:bg-stone-100 selection:text-neutral-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-black bg-[url('/background.png')] bg-cover bg-center bg-no-repeat after:absolute after:inset-0 after:bg-black/25"
      />
      <header className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-7 px-3 pb-5 pt-10 sm:gap-10 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-10 lg:px-8 lg:pt-20 xl:px-12">
        <div className="min-w-0 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-300">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-emerald-400"
            />
            Off-the-clock &amp; logs
          </div>
          <h1 className="header-font mt-4 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-tighter text-[#ff9100] [overflow-wrap:anywhere]">
            Random Stuff<span className="text-neutral-400">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[64ch] text-base leading-relaxed text-neutral-300 sm:text-lg lg:mx-0">
            A corner of the internet for things outside my resume — daily commit
            streaks, where to ping me on Discord, and a running log of every
            anime, series, and movie I have watched.
          </p>
        </div>

        <aside
          aria-label="Discord"
          className={`${surface} mx-auto w-full max-w-lg p-5 sm:p-6 lg:max-w-none`}
        >
          <p className="text-sm font-medium text-neutral-400">Discord</p>
          <div className="mt-3 flex min-w-0 items-center gap-2">
            <Hash
              aria-hidden="true"
              className="size-5 shrink-0 text-orange-300"
              strokeWidth={2.3}
            />
            <h2 className="min-w-0 text-xl font-semibold leading-snug tracking-tight text-neutral-100 [overflow-wrap:anywhere]">
              {RANDOM_CONFIG.discord.displayTag}
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-neutral-300 [overflow-wrap:anywhere]">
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
              className="mt-3 text-sm leading-relaxed text-neutral-300"
            >
              Copy unavailable. Select the ID above to copy it manually.
            </p>
          )}
        </aside>
      </header>

      <main className="mx-auto w-full max-w-6xl min-w-0 px-3 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8 xl:px-12">
        <div className="space-y-14 sm:space-y-20 lg:space-y-24">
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
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4 text-sm font-medium text-neutral-400">
                  <BookOpen
                    aria-hidden="true"
                    className="size-5 shrink-0 text-orange-300"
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
                <div className="flex items-center gap-2.5 border-b border-white/10 pb-4 text-sm font-medium text-neutral-400">
                  <Music2
                    aria-hidden="true"
                    className="size-5 shrink-0 text-orange-300"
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
            <div
              className={`${surface} grid min-w-0 items-stretch gap-5 p-4 sm:p-6 md:grid-cols-2 lg:gap-7 lg:p-8`}
            >
              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-2.5 text-sm font-medium text-neutral-400">
                  <Film
                    aria-hidden="true"
                    className="size-5 shrink-0 text-orange-300"
                  />
                  Anime, movies &amp; series
                </div>
                <h3 className="mt-3 header-font text-2xl font-semibold leading-snug tracking-tight text-neutral-100">
                  My Recommendations to Watch
                </h3>
                <p className="mt-3 max-w-[72ch] text-[15px] leading-[1.75] text-neutral-300 sm:text-base">
                  A curated collection of movies and shows that I believe
                  everyone should watch at least once.
                </p>
                <dl className="my-6 grid grid-cols-3 gap-2 border-y border-white/10 py-5 text-center sm:gap-4">
                  {(["Anime", "Series", "Movie"] as const).map((category) => (
                    <div
                      key={category}
                      className="flex min-w-0 flex-col-reverse gap-1"
                    >
                      <dt className="text-sm text-neutral-400">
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
              <div className="relative isolate flex min-h-64 min-w-0 flex-col justify-end overflow-hidden rounded-[24px] border border-white/10 bg-neutral-900 shadow-[0_8px_24px_rgba(0,0,0,0.5)] sm:min-h-72 sm:rounded-[32px]">
                {bannerOk ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={RANDOM_CONFIG.watchBanner.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setBannerOk(false)}
                    className="absolute inset-0 -z-10 h-max w-full object-cover object-center"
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
                  className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/60 to-black/10"
                />
                <div className="bg-black/25 p-5 backdrop-blur-xs border border-gray-400/10 rounded-3xl shadow-md shadow-white/20  mr-2 ml-2 mb-2  sm:p-6">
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
                  className="shrink-0 text-sm text-neutral-400"
                >
                  Showing {filteredWatchlist.length} entries
                </p>
              </div>
              <ul className="mt-5 grid min-w-0 gap-2 sm:grid-cols-2">
                {filteredWatchlist.map((item, index) => (
                  <li
                    key={`${item.title}-${index}`}
                    className="flex min-w-0 flex-wrap items-center gap-2.5 rounded-[30px] border border-white/10 bg-white/5 px-3 py-3 text-sm leading-relaxed text-neutral-100 shadow-[0_3px_10px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.06)] sm:px-4 sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full bg-orange-300"
                    />
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                      {item.title}
                    </span>
                    <span className="ml-auto shrink-0 rounded-full bg-[#ff9100] px-2.5 py-1 text-xs font-semibold text-black">
                      {item.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-neutral-400 sm:mt-24">
          <span>Kinshuk Jain © {new Date().getFullYear()}</span>
          <span>Hand-coded · No templates</span>
        </footer>
      </main>
    </div>
  );
}

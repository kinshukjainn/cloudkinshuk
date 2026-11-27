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
  year?: string;
  rating?: string;
  note?: string;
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
    fallbackGradient: true,
    subtitle: "Personal Watchlist & Archive",
  },
  watchlist: [
    // Anime
    {
      title: "Attack on Titan",
      category: "Anime",
      year: "2013–2023",
      rating: "10/10",
    },
    { title: "Death Note", category: "Anime", year: "2006", rating: "9.5/10" },
    {
      title: "Chainsaw Man",
      category: "Anime",
      year: "2011",
      rating: "9.5/10",
    },
    {
      title: "Jojos Bizare adventure",
      category: "Anime",
      year: "1987-still airing",
      rating: "9/10",
    },
    {
      title: "Jujutsu Kaisen",
      category: "Anime",
      year: "2020–Present",
      rating: "8.5/10",
    },
    {
      title: "Demon Slayer(all Parts)",
      category: "Anime",
      year: "2019–Present",
      rating: "8.5/10",
    },
    {
      title: "Fullmetal Alchemist: Brotherhood",
      category: "Anime",
      year: "2009",
      rating: "9.5/10",
    },
    {
      title: "My hero Academia",
      category: "Anime",
      year: "2004",
      rating: "9.5/10",
    },

    // Series
    {
      title: "Special Ops",
      category: "Series",
      year: "2015–2019",
      rating: "10/10",
    },
    { title: "Asur", category: "Series", year: "2017–2020", rating: "9.5/10" },
    {
      title: "Pritam and Pedro",
      category: "Series",
      year: "2026",
      rating: "7/10",
    },
    {
      title: "Squid Game",
      category: "Series",
      year: "2021–2025",
      rating: "8.5/10",
    },
    {
      title: "Mirzapur",
      category: "Series",
      year: "2019-present",
      rating: "7.5/10",
    },
    {
      title: "The Railway Men",
      category: "Series",
      year: "2023",
      rating: "9.5/10",
    },
    {
      title: "Mumbai Diaries 26/11",
      category: "Series",
      year: "2022-25",
      rating: "9.5/10",
    },
    {
      title: "Scam 1992",
      category: "Series",
      year: "2021",
      rating: "9.5/10",
    },

    // Movies
    { title: "Oppenhiemer", category: "Movie", year: "2023", rating: "10/10" },
    { title: "Oddesey", category: "Movie", year: "2026", rating: "9/10" },
    {
      title: "The Substance",
      category: "Movie",
      year: "2023",
      rating: "8/10",
    },
    { title: "Dune", category: "Movie", year: "2022", rating: "9.8/10" },
    {
      title: "Dune part -2 ",
      category: "Movie",
      year: "2024",
      rating: "9.5/10",
    },
    {
      title: "Chaava",
      category: "Movie",
      year: "2016",
      rating: "9/10",
    },
    {
      title: "Avengers : Endgame",
      category: "Movie",
      year: "2016",
      rating: "9/10",
    },
    {
      title: "Avengers : Infinity war",
      category: "Movie",
      year: "2016",
      rating: "9/10",
    },
    {
      title: "Ant-man and the wasp Quantamania",
      category: "Movie",
      year: "2016",
      rating: "9/10",
    },
    {
      title: "Dhurandhar",
      category: "Movie",
      year: "2025",
      rating: "9/10",
    },
    {
      title: "Dhurandhar: The Revenge",
      category: "Movie",
      year: "2026",
      rating: "9/10",
    },
  ] as WatchItem[],
};

/* ── SHARED COMPONENTS ──────────────────────────────────── */

function SectionHeading({ title, id }: { title: string; id: string }) {
  return (
    <h2
      id={id}
      className="header-font mb-8 text-center text-[clamp(1.85rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.035em] text-zinc-100 sm:mb-12"
    >
      {title}
    </h2>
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
      className="inline-flex min-h-12 w-full min-w-0 items-center justify-center gap-2 rounded-2xl border border-[#3b3a37] bg-[#20201e] px-4 py-2 text-center text-sm font-bold leading-snug text-zinc-100 transition-colors hover:border-[#68635a] hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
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
    <article className="grid min-w-0 gap-4 py-5 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_172px] sm:items-center sm:gap-6 sm:py-6">
      <div className="flex min-w-0 items-start gap-3">
        <ChevronsRight
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-[#e9b978]"
          strokeWidth={2}
        />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
            {title}
          </h3>
          {description && (
            <p className="mt-2 max-w-[72ch] text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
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
  0: "bg-[#30302d]",
  1: "bg-green-900",
  2: "bg-green-700",
  3: "bg-green-500",
  4: "bg-emerald-300",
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
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    const controller = new AbortController();

    async function fetchContributions() {
      setLoading(true);
      setError(false);
      setDays([]);
      setSelectedDay(null);
      setHoveredDay(null);

      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load GitHub activity");
        const data = await res.json();
        if (controller.signal.aborted) return;
        if (!Array.isArray(data.contributions)) {
          throw new Error("Invalid contribution data");
        }

        const contributions: ContributionDay[] = [...data.contributions].sort(
          (a, b) => a.date.localeCompare(b.date),
        );
        setDays(contributions);
        setTotal(
          data.total?.lastYear ??
            contributions.reduce((sum, day) => sum + day.count, 0),
        );
        setSelectedDay(contributions[contributions.length - 1] ?? null);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchContributions();
    return () => controller.abort();
  }, [username, attempt]);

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
      setHoveredDay(null);
      setSelectedDay(nextDay);
      cellRefs.current.get(nextDay.date)?.focus();
    }
  }

  return (
    <div className="min-w-0 rounded-2xl border border-[#30302d] bg-[#181816] p-4 sm:p-6 lg:p-8">
      <div className="flex min-w-0 flex-col gap-3 border-b border-[#30302d] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="flex min-w-0 items-center gap-2.5 text-lg font-semibold text-zinc-100">
            <GitCommit
              aria-hidden="true"
              className="size-5 shrink-0 text-[#e9b978]"
            />
            <span className="min-w-0 [overflow-wrap:anywhere]">
              @{username}
            </span>
          </h3>
          <p
            aria-live="polite"
            className="mt-1 text-sm leading-relaxed text-zinc-300 sm:text-base"
          >
            {loading
              ? "Loading GitHub activity…"
              : error
                ? "GitHub activity is currently unavailable."
                : `${total.toLocaleString()} contributions in the last year`}
          </p>
        </div>
        <div className="flex min-h-6 flex-wrap items-center gap-2 text-sm leading-relaxed text-zinc-400">
          {!loading && !error && days.length > 0 && inspectedDay && (
            <span aria-live="polite">
              <strong className="font-semibold text-zinc-200">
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
          className="grid min-h-44 place-items-center py-6 text-sm text-zinc-400"
        >
          <span className="flex items-center gap-3">
            <RefreshCw
              aria-hidden="true"
              className="size-5 text-[#e9b978] motion-safe:animate-spin"
            />
            Fetching contributions…
          </span>
        </div>
      ) : error ? (
        <div className="flex min-h-44 flex-col items-center justify-center gap-4 py-6 text-center">
          <p className="text-sm leading-relaxed text-zinc-300">
            The contribution graph could not be loaded. Please try again.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#3b3a37] bg-[#20201e] px-5 text-sm font-bold text-zinc-100 transition-colors hover:bg-[#2a2926] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            <RefreshCw aria-hidden="true" className="size-4" /> Try again
          </button>
        </div>
      ) : days.length === 0 ? (
        <p className="py-12 text-center text-sm text-zinc-300">
          No contribution data was returned.
        </p>
      ) : (
        <>
          <div className="mt-5 min-w-0 overflow-x-auto overscroll-x-contain pb-3">
            <div
              className="flex w-max min-w-full gap-1 py-1"
              role="group"
              aria-label="Daily GitHub contributions; use arrow keys to navigate"
            >
              <div
                aria-hidden="true"
                className="grid shrink-0 auto-rows-fr grid-rows-7 gap-1 pr-1 text-xs text-zinc-400"
              >
                <span /> <span>Mon</span> <span /> <span>Wed</span> <span />{" "}
                <span>Fri</span> <span />
              </div>
              {weeks.map((week, weekIndex) => (
                <div
                  key={weekIndex}
                  className="flex min-w-3.5 flex-1 flex-col gap-1 sm:min-w-4"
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
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onFocus={() => setSelectedDay(day)}
                        onClick={() => setSelectedDay(day)}
                        onKeyDown={(event) => handleGraphKey(event, day)}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`aspect-square w-full cursor-pointer rounded-sm transition-colors hover:ring-1 hover:ring-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-300 ${levelColors[day.level] ?? levelColors[0]}`}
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
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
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
                  className={`size-3.5 rounded-sm ${levelColors[level]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}

      <div className="mt-6 border-t border-[#30302d] pt-5 sm:max-w-none">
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
    <div className="min-h-screen bg-[#10100f] text-zinc-200 antialiased selection:bg-[#e9b978] selection:text-[#17130d]">
      {/* Same gradient, content width and typography as the homepage. */}
      <div className="bg-linear-to-b from-green-900 to-[#10100f]">
        <header className="mx-auto grid w-full max-w-[1160px] min-w-0 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-12 lg:px-10 lg:py-20">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-emerald-400"
              />
              Off-the-clock &amp; logs
            </div>
            <h1 className="header-font mt-4 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.05em] text-zinc-50 [overflow-wrap:anywhere]">
              Random Stuff..
            </h1>
            <p className="mt-6 max-w-[72ch] text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
              A corner of the internet for things outside my resume — daily
              commit streaks, where to ping me on Discord, and a running log of
              every anime, series, and movie I have watched.
            </p>
          </div>

          <aside
            aria-label="Discord"
            className="w-full min-w-0 rounded-2xl border border-[#30302d] bg-[#181816] p-5 sm:max-w-md sm:p-6 lg:max-w-none"
          >
            <p className="text-sm font-medium text-zinc-400">Discord</p>
            <div className="mt-3 flex min-w-0 items-center gap-2">
              <Hash
                aria-hidden="true"
                className="size-5 shrink-0 text-[#e9b978]"
                strokeWidth={2.3}
              />
              <h2 className="min-w-0 text-xl font-semibold leading-snug tracking-tight text-zinc-100 [overflow-wrap:anywhere]">
                {RANDOM_CONFIG.discord.displayTag}
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300 [overflow-wrap:anywhere]">
              ID:{" "}
              <span className="select-all font-medium text-zinc-200">
                {RANDOM_CONFIG.discord.username}
              </span>
            </p>
            <div className="mt-5 grid min-w-0 grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex min-h-12 w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#e9b978] px-4 py-2 text-center text-sm font-bold leading-snug text-[#17130d] transition-colors hover:bg-[#f5cc96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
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
                className="mt-3 text-sm leading-relaxed text-zinc-300"
              >
                Copy unavailable. Select the ID above to copy it manually.
              </p>
            )}
          </aside>
        </header>
      </div>

      <main className="mx-auto w-full max-w-[1160px] min-w-0 px-4 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <div className="space-y-16 sm:space-y-24">
          <section aria-labelledby="articles-heading" className="min-w-0">
            <SectionHeading
              title="Blogs & Articles I Follow"
              id="articles-heading"
            />
            <div className="flex items-center gap-2.5 border-b border-[#30302d] pb-4 text-sm font-medium text-zinc-400">
              <BookOpen
                aria-hidden="true"
                className="size-5 shrink-0 text-[#e9b978]"
              />
              Favourite reads
            </div>
            <div className="mt-5 divide-y divide-[#30302d]">
              <ResourceRow
                title="WhatsApp (Beta Version) Blogs for Android"
                href="https://wabetainfo.com/"
              />
              <ResourceRow
                title="Amazon Web Services Documentation & Blogs"
                href="https://aws.amazon.com/blogs/"
              />
            </div>
          </section>

          <section aria-labelledby="spotify-heading" className="min-w-0">
            <SectionHeading title="Spotify Playlist" id="spotify-heading" />
            <div className="flex items-center gap-2.5 border-b border-[#30302d] pb-4 text-sm font-medium text-zinc-400">
              <Music2
                aria-hidden="true"
                className="size-5 shrink-0 text-[#e9b978]"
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
          </section>

          <section aria-labelledby="github-heading" className="min-w-0">
            <SectionHeading title="GitHub Activity" id="github-heading" />
            <GitHubCommitsGraph username={RANDOM_CONFIG.githubUsername} />
          </section>

          <section aria-labelledby="watchlist-heading" className="min-w-0">
            <SectionHeading title="Watchlist Archive" id="watchlist-heading" />
            <div className="grid min-w-0 items-stretch gap-6 md:grid-cols-2 lg:gap-10">
              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-400">
                  <Film
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#e9b978]"
                  />
                  Anime, movies &amp; series
                </div>
                <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-zinc-100">
                  My personal watchlist
                </h3>
                <p className="mt-3 max-w-[72ch] text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
                  A collection of movies and shows I&apos;ve binged or watched
                  in theatres whenever my brain needed a restart. Basically, my
                  alternative to debugging life&apos;s problems.
                </p>
                <dl className="my-6 grid grid-cols-3 gap-2 border-y border-[#30302d] py-5 text-center sm:gap-4">
                  {(["Anime", "Series", "Movie"] as const).map((category) => (
                    <div
                      key={category}
                      className="flex min-w-0 flex-col-reverse gap-1"
                    >
                      <dt className="text-sm text-zinc-400">
                        {category === "Movie" ? "Movies" : category}
                      </dt>
                      <dd className="text-2xl font-semibold tabular-nums text-zinc-100 sm:text-3xl">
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
                  className="mt-auto inline-flex min-h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#e9b978] px-4 py-3 text-left text-sm font-bold leading-snug text-[#17130d] transition-colors hover:bg-[#f5cc96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:px-5"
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
              <div className="relative isolate flex min-h-64 min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-[#30302d] bg-[#20201e] sm:min-h-72">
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
                    className="absolute inset-0 -z-10 grid place-items-center bg-[#181816]"
                  >
                    <Film
                      className="size-16 text-zinc-600"
                      strokeWidth={1.25}
                    />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/60 to-black/10"
                />
                <div className="bg-black/60 p-5 sm:p-6">
                  <p className="text-sm font-medium text-zinc-200">
                    {RANDOM_CONFIG.watchBanner.subtitle}
                  </p>
                  <h3 className="header-font mt-2 text-2xl font-semibold leading-tight tracking-tight text-zinc-50 sm:text-3xl">
                    {counts.All} titles logged
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {counts.Anime} anime · {counts.Series} series ·{" "}
                    {counts.Movie} movies
                  </p>
                </div>
              </div>
            </div>

            <div
              id={watchlistId}
              hidden={!watchMenuOpen}
              className="mt-8 min-w-0 border-t border-[#30302d] pt-6 sm:mt-10 sm:pt-8"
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
                      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 ${selectedFilter === filter ? "bg-[#e9b978] text-[#17130d]" : "bg-[#242422] text-zinc-200 hover:bg-[#34332f]"}`}
                    >
                      {filter === "Movie" ? "Movies" : filter} ({counts[filter]}
                      )
                    </button>
                  ))}
                </div>
                <p
                  aria-live="polite"
                  className="shrink-0 text-sm text-zinc-400"
                >
                  Showing {filteredWatchlist.length} entries
                </p>
              </div>
              <ul className="mt-5 divide-y divide-[#30302d]">
                {filteredWatchlist.map((item, index) => (
                  <li
                    key={`${item.title}-${index}`}
                    className="flex min-w-0 items-start gap-3 py-3 text-base leading-relaxed text-zinc-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#e9b978]"
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[#30302d] pt-6 text-sm leading-relaxed text-zinc-400 sm:mt-24">
          <span>Kinshuk Jain © {new Date().getFullYear()}</span>
          <span>Hand-coded · No templates</span>
        </footer>
      </main>
    </div>
  );
}

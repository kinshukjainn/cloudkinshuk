"use client";

import { themeOptions } from "./themeoptions";
import { useSiteTheme } from "./useSavedchoice";

const isLight = (id: string) => id.startsWith("light-");

const groups = [
  { title: "Dark", themes: themeOptions.filter(({ id }) => !isLight(id)) },
  { title: "Light", themes: themeOptions.filter(({ id }) => isLight(id)) },
];

// Page, button, quiet text, heading and link colours, in that order.
const SWATCHES = [
  "bg-gray-900",
  "bg-gray-700",
  "bg-slate-400",
  "bg-white",
  "bg-blue-400",
];

const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition duration-150 after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-blue-400 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100";

export default function ThemePicker() {
  const [activeTheme, setTheme] = useSiteTheme();
  const activeName = themeOptions.find(({ id }) => id === activeTheme)?.name;

  return (
    <div className="@container">
      <p role="status" className="sr-only">
        {activeName} theme is in use
      </p>

      {groups.map(({ title, themes }) => (
        <section
          key={title}
          aria-labelledby={`${title}-themes`}
          className="pt-12 @3xl:pt-16"
        >
          <h2
            id={`${title}-themes`}
            className="text-2xl font-bold tracking-tight text-white @3xl:text-[1.75rem]"
          >
            {title}
          </h2>

          <ul className="mt-6 grid gap-5 @xl:grid-cols-2">
            {themes.map((theme) => {
              const active = theme.id === activeTheme;
              return (
                /* data-theme-preview gives each card its own theme's colours, so
                   the classes inside show that theme, not the one in use. */
                <li
                  key={theme.id}
                  data-theme-preview={theme.id}
                  className={`relative flex min-w-0 flex-col rounded-3xl border bg-gray-900 text-slate-300 ${
                    active
                      ? "border-blue-400 ring-2 ring-blue-400"
                      : "border-black"
                  }`}
                >
                  <div className="grow p-5 @3xl:p-7">
                    <h3 className="text-xl leading-7 font-semibold text-white">
                      {theme.name}
                    </h3>
                    <p className="mt-2 leading-7">{theme.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-b-[calc(1.5rem-1px)] border-t border-black bg-gray-800 px-5 py-4 @3xl:px-7">
                    <span aria-hidden="true" className="flex -space-x-1.5">
                      {SWATCHES.map((color) => (
                        <span
                          key={color}
                          className={`size-7 rounded-full ring-2 ring-gray-800 ${color}`}
                        />
                      ))}
                    </span>

                    <button
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setTheme(theme.id)}
                      className={`${BUTTON} ${
                        active
                          ? "bg-blue-400/15 text-blue-300 ring-1 ring-blue-400/40 ring-inset"
                          : "cursor-pointer bg-white text-slate-950 hover:bg-slate-200"
                      }`}
                    >
                      {active && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-4 shrink-0"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      )}
                      {active ? "In use" : "Use theme"}
                      <span className="sr-only">: {theme.name}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

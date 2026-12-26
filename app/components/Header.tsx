"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import FontPicker from "./Fontpicker";
import PixelBrand from "./PixelBrand";
import { useSiteTheme } from "./useSavedchoice";

/* To add a page to the header, add it here. Nothing below needs to change.
   Icons are drawn on a 16 x 16 grid and take the colour of the link. */
const navLinks: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: "Blogs",
    href: "/blogs",
    icon: (
      <>
        <path d="M9.5 1.75H4.25a1.5 1.5 0 0 0-1.5 1.5v9.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5V5.5z" />
        <path d="M5.75 8h4.5M5.75 11h4.5" />
      </>
    ),
  },
  {
    name: "Random stuff",
    href: "/explore",
    icon: (
      <>
        <path d="M1.5 4.5h1.75a3 3 0 0 1 2.5 1.35l2.9 4.3a3 3 0 0 0 2.5 1.35h3.1" />
        <path d="M1.5 11.5h1.75a3 3 0 0 0 2.5-1.35l2.9-4.3a3 3 0 0 1 2.5-1.35h3.1" />
        <path d="m12.25 2.5 2 2-2 2M12.25 9.5l2 2-2 2" />
      </>
    ),
  },
  {
    name: "Themes",
    href: "/themes-clk",
    icon: (
      <>
        <circle cx="8" cy="8" r="6.25" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </>
    ),
  },
];

/* The colour names (line, heading, body, accent) are set in themes.css, so the
   header follows the theme. All of them pass WCAG AA in every theme. */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/* Phones only: a filled, outlined box that dips when pressed, so it reads as a
   button. From sm up none of this applies and the links are plain text. */
const PHONE_BUTTON =
  "touch-manipulation max-sm:rounded-lg max-sm:border max-sm:bg-gray-800 max-sm:active:scale-[0.96] motion-reduce:active:scale-100";

export default function Header() {
  const pathname = usePathname();
  useSiteTheme(); // The header is on every page, so the saved theme is too.
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    /* Stays in view while scrolling, except where the two-row phone layout would
       cover too much of a short screen (small phones held sideways, heavy zoom). */
    <header className="sticky top-0 z-50 w-full border-b border-line bg-gray-900 max-sm:[@media(max-height:28rem)]:relative">
      {/* Same width as the page column, so the header lines up with the text below it.
          "relative" is what the font dropdown is positioned against.
          Phones: brand and font picker on top, links in their own row below.
          From sm up: everything on one line. */}
      <div className="relative mx-auto flex min-h-14 w-full max-w-[42rem] flex-wrap items-center gap-x-2 px-5 max-sm:pt-1 max-sm:pb-2 sm:gap-x-4 sm:px-6">
        {/* Brand: grows into whatever space the rest leaves. */}
        <PixelBrand current={pathname === "/"} className={FOCUS} />

        <nav
          aria-label="Main navigation"
          className="max-sm:order-last max-sm:w-full"
        >
          {/* On phones the links stretch to fill the row, and extra ones wrap onto
              a new row. The text shrinks a little with the screen, never below 12px. */}
          <ul className="flex flex-wrap items-center gap-1.5 max-sm:text-[clamp(0.75rem,3.75vw,0.875rem)] sm:gap-x-3">
            {navLinks.map(({ name, href, icon }) => {
              const active = isActive(href);
              return (
                <li key={href} className="max-sm:flex-auto">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center gap-x-1.5 whitespace-nowrap decoration-2 underline-offset-[7px] transition motion-reduce:transition-none max-sm:w-full max-sm:justify-center max-sm:px-1 ${FOCUS} ${PHONE_BUTTON} ${
                      active
                        ? "text-accent underline decoration-accent max-sm:border-accent"
                        : "text-body hover:text-heading hover:underline hover:decoration-line-strong max-sm:border-line-strong"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="size-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {icon}
                    </svg>
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Stays on the right edge even if it ever wraps. */}
        <div className="ml-auto">
          <FontPicker className={FOCUS} />
        </div>
      </div>
    </header>
  );
}

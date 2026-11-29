"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Blogs", href: "/blogs" },
  { name: "Random stuff", href: "/explore" },
];

const glassSurface =
  "border border-white/15 bg-neutral-900/50 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_10px_40px_rgba(0,0,0,0.6),0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.15),inset_0_-4px_12px_rgba(0,0,0,0.3)]";

const buttonBase =
  "inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-center text-sm font-semibold leading-snug transition-all duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-100";

const activeButton =
  "border-white/30 bg-stone-100 text-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.8),inset_0_-3px_6px_rgba(0,0,0,0.12)]";

const inactiveButton =
  "border-white/10 bg-white/5 text-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.12),inset_0_-3px_6px_rgba(0,0,0,0.35)] hover:border-white/25 hover:bg-white/10";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-3 z-50 mt-3 w-full px-3 sm:top-4 sm:mt-4 sm:px-6">
      <div className="relative mx-auto w-full min-w-0 max-w-[1024px]">
        {/* Main liquid glass navbar */}
        <div
          className={`relative flex min-h-[72px] w-full min-w-0 items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:min-h-[80px] sm:gap-6 sm:px-6 lg:px-8 ${glassSurface}`}
        >
          {/* Subtle glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Logo */}
          <Link
            href="/"
            aria-label="Cloudkinshuk home"
            onClick={() => setIsOpen(false)}
            className="headerheading group flex min-w-0 flex-col justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <div className="flex min-w-0 items-baseline">
              <span className="truncate text-[clamp(1.15rem,5vw,1.75rem)] font-light leading-none tracking-tight text-zinc-200 transition-colors duration-200 group-hover:text-white">
                Cloudkinshuk
              </span>

              <span className="shrink-0 text-base font-bold leading-none text-zinc-200 transition-colors duration-200 group-hover:text-white sm:text-xl">
                .in
              </span>
            </div>

            <span className="mt-1.5 w-fit max-w-full truncate rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[8px] font-semibold uppercase leading-none tracking-widest text-zinc-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] sm:text-[10px]">
              Developer / Engineer
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Desktop navigation"
            className="hidden shrink-0 items-center gap-2 md:flex lg:gap-3"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`${buttonBase} ${
                  isActive(link.href) ? activeButton : inactiveButton
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`relative grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-12 md:hidden ${
              isOpen ? activeButton : inactiveButton
            }`}
          >
            <span className="relative block size-6">
              <Menu
                aria-hidden="true"
                strokeWidth={1.8}
                className={`absolute inset-0 size-6 motion-safe:transition-all motion-safe:duration-300 ${
                  isOpen
                    ? "scale-75 rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100"
                }`}
              />

              <X
                aria-hidden="true"
                strokeWidth={1.8}
                className={`absolute inset-0 size-6 motion-safe:transition-all motion-safe:duration-300 ${
                  isOpen
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-75 -rotate-90 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>

        {/* Floating mobile glass navigation */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          inert={!isOpen}
          className={`absolute inset-x-0 top-full grid min-w-0 rounded-[32px] motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-in-out md:hidden ${
            isOpen
              ? `pointer-events-auto mt-3 grid-rows-[1fr] translate-y-0 opacity-100 ${glassSurface}`
              : "pointer-events-none mt-0 grid-rows-[0fr] -translate-y-2 border border-transparent opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="flex min-w-0 flex-col gap-2.5 p-3 sm:p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`${buttonBase} w-full ${
                    isActive(link.href) ? activeButton : inactiveButton
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

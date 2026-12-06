"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const navLinks = [
  { name: "Blogs", href: "/blogs" },
  { name: "Random stuff", href: "/explore" },
];

const navigationBase =
  "group relative inline-flex min-h-11 min-w-0 items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium leading-relaxed transition-colors duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff]";

const activeLink = "bg-[#1b2636] text-[#b1d5ff]";

const inactiveLink = "text-neutral-300 hover:bg-[#1c1c1c] hover:text-white";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const navigationId = useId();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#272727] bg-[#0b0b0b]/95 text-neutral-100 backdrop-blur-xl ">
      <div className="relative mx-auto w-full min-w-0 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main header */}
        <div className="flex min-h-16 min-w-0 items-center justify-between gap-3 py-3 sm:min-h-[72px] sm:gap-6">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Cloudkinshuk home"
            onClick={() => setIsOpen(false)}
            className="group flex min-w-0 flex-col justify-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b1d5ff]"
          >
            <div className="flex min-w-0 items-baseline">
              <span className="truncate text-[clamp(1.1rem,4.5vw,1.5rem)] font-semibold leading-tight tracking-tight text-neutral-100 transition-colors duration-200 group-hover:text-white">
                Cloudkinshuk
              </span>

              <span className="shrink-0 text-lg font-semibold leading-tight tracking-tight text-[#b1d5ff] sm:text-xl">
                .in
              </span>
            </div>

            <span className="mt-1 truncate text-[11px] font-normal leading-relaxed tracking-wide text-neutral-400 sm:text-xs">
              Developer / Engineer
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Desktop navigation"
            className="hidden shrink-0 items-center gap-1.5 sm:flex lg:gap-3"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${navigationBase} ${
                    active ? activeLink : inactiveLink
                  }`}
                >
                  <span>{link.name}</span>

                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="size-3.5 shrink-0 opacity-70 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />

                  {active && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={
                        reducedMotion ? undefined : "header-active-indicator"
                      }
                      className="absolute inset-x-3 bottom-0 h-0.5 rounded-sm bg-[#78b4f5]"
                      transition={{
                        duration: reducedMotion ? 0 : 0.2,
                        ease: "easeOut",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls={navigationId}
            className={`relative grid size-11 shrink-0 place-items-center rounded-md border transition-colors duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b1d5ff] sm:hidden ${
              isOpen
                ? "border-[#354967] bg-[#1b2636] text-[#b1d5ff]"
                : "border-[#303030] bg-[#141414] text-neutral-200 hover:bg-[#202020]"
            }`}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 0.9,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.1,
                }}
                className="grid place-items-center"
              >
                {isOpen ? (
                  <X aria-hidden="true" className="size-5" strokeWidth={1.8} />
                ) : (
                  <Menu
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.8}
                  />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile navigation */}
        <div id={navigationId} className="sm:hidden">
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={reducedMotion ? false : { opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -5,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.18,
                  ease: "easeOut",
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setIsOpen(false);
                  }
                }}
                className="absolute inset-x-0 top-full border-b border-t border-[#272727] bg-[#0e0e0e] px-4 py-3 shadow-lg shadow-black/20"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  {navLinks.map((link) => {
                    const active = isActive(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`${navigationBase} w-full justify-between px-4 py-3 ${
                          active ? activeLink : inactiveLink
                        }`}
                      >
                        <span className="min-w-0">{link.name}</span>

                        <ArrowRight
                          aria-hidden="true"
                          strokeWidth={1.8}
                          className="size-4 shrink-0 opacity-80 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none"
                        />
                      </Link>
                    );
                  })}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

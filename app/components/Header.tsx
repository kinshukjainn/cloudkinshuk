"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Blogs", href: "/blogs" },
  { name: "Random stuff", href: "/explore" },
];

// nodejs.org-style palette (matches the home page).
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#84ba64]";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const navigationId = useId();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#232b38] bg-[#0d121c]/90 text-[#e6edf3] backdrop-blur supports-[backdrop-filter]:bg-[#0d121c]/80">
      <div className="mx-auto flex h-16 w-full min-w-0 max-w-6xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Cloudkinshuk home"
          onClick={() => setIsOpen(false)}
          className={`flex min-w-0 shrink-0 items-center gap-3 rounded-md ${FOCUS_RING}`}
        >
          <span className="flex min-w-0 items-baseline text-lg font-semibold tracking-tight">
            <span className="truncate text-white">Cloudkinshuk</span>
            <span className="shrink-0 text-[#84ba64]">.in</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px shrink-0 bg-[#2f3846] md:block"
          />
          <span className="hidden truncate font-mono text-[11px] text-[#9aa4b2] md:block">
            Developer / Engineer
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-1 sm:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex h-full items-center px-3 text-[15px] font-medium transition-colors motion-reduce:transition-none ${FOCUS_RING} focus-visible:outline-offset-[-4px] ${
                  active ? "text-[#84ba64]" : "text-[#e6edf3] hover:text-white"
                }`}
              >
                <span
                  className={`rounded-md px-1 py-1.5 ${active ? "" : "group-hover:bg-white/5"}`}
                >
                  {link.name}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#84ba64]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls={navigationId}
          className={`ml-auto grid size-10 shrink-0 place-items-center rounded-md border transition-colors motion-reduce:transition-none sm:hidden ${FOCUS_RING} ${
            isOpen
              ? "border-[#3e7a35] bg-[#417e38]/20 text-white"
              : "border-[#2f3846] text-[#e6edf3] hover:bg-[#161d28] hover:text-white"
          }`}
        >
          {isOpen ? (
            <X aria-hidden="true" className="size-5" strokeWidth={1.8} />
          ) : (
            <Menu aria-hidden="true" className="size-5" strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      <div id={navigationId} className="sm:hidden">
        {isOpen && (
          <nav
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsOpen(false);
            }}
            className="border-t border-[#232b38] bg-[#0d121c] px-4 py-2"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center border-l-2 px-3 text-base font-medium transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                        active
                          ? "border-[#84ba64] text-[#84ba64]"
                          : "border-transparent text-[#e6edf3] hover:bg-[#161d28] hover:text-white"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

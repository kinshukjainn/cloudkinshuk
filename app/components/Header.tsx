"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "blogs", href: "/blogs" },
  { name: "random stuff", href: "/explore" },
];

/* Same terminal-dark palette as the home page.
     page #0b0e14   border #1f2630   heading #f3f6f9
     body #b6c0cc   accent #7ee787 (all pass WCAG AA on the page) */
const FOCUS =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ee787]";

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1f2630] bg-[#0b0e14]/90 backdrop-blur supports-[backdrop-filter]:bg-[#0b0e14]/75">
      {/* Same width as the page column, so the header lines up with the text below it. */}
      <div className="mx-auto flex min-h-14 w-full max-w-[42rem] flex-wrap items-center justify-between gap-x-4 px-5  text-sm sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label="cloudkinshuk.in, home"
          aria-current={onHome ? "page" : undefined}
          className={`group inline-flex min-h-11 items-center ${FOCUS}`}
        >
          <span aria-hidden="true" className="mr-2 text-[#7ee787]">
            $
          </span>
          <span className="font-semibold text-[#f3f6f9] transition-colors group-hover:text-white">
            cloudkinshuk
          </span>
          <span className="text-[#7ee787]">.in</span>
        </Link>

        {/* Navigation: only a couple of links, so it stays inline on every screen size. */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-x-4 sm:gap-x-6">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center decoration-2 underline-offset-[7px] transition-colors motion-reduce:transition-none ${FOCUS} ${
                      active
                        ? "text-[#7ee787] underline decoration-[#7ee787]"
                        : "text-[#b6c0cc] hover:text-[#f3f6f9] hover:underline hover:decoration-[#3a4452]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Blogs", href: "/blogs" },
  // { name: "Random stuff", href: "/explore" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-t-4 border-b border-t-neutral-700 border-b-neutral-800 bg-[#101010]">
      <div className="mx-auto flex min-h-[70px] max-w-[1024px] items-center px-5 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Cloudkinshuk home"
          onClick={() => setIsOpen(false)}
          className="headerheading group mr-10 flex flex-col justify-center"
        >
          <div className="flex items-baseline">
            <span className="text-[28px] font-light leading-none tracking-tight text-zinc-200 transition-colors duration-200 group-hover:text-white">
              Cloudkinshuk
            </span>

            <span className="text-[20px] font-bold leading-none text-zinc-200 transition-colors duration-200 group-hover:text-white">
              .in
            </span>
          </div>

          <span className="mt-1 w-fit bg-neutral-800 px-1.5 py-0.5 text-[10px] font-bold leading-none tracking-[0.2em] text-zinc-300 transition-colors duration-200 group-hover:bg-neutral-700 group-hover:text-white">
            Developer / Engineer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Desktop navigation"
          className="hidden items-center gap-8 sm:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`group relative py-2 text-[17px] transition-colors duration-200 ${
                isActive(link.href)
                  ? "font-semibold text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {link.name}

              <span
                aria-hidden="true"
                className={`absolute bottom-1 left-0 h-px w-full origin-left bg-zinc-300 motion-safe:transition-transform motion-safe:duration-200 ${
                  isActive(link.href)
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="ml-auto grid size-11 place-items-center rounded-md text-zinc-400 transition-colors duration-200 hover:bg-neutral-800 hover:text-white sm:hidden"
        >
          <span className="relative block size-7">
            <Menu
              size={28}
              strokeWidth={1.5}
              aria-hidden="true"
              className={`absolute inset-0 motion-safe:transition-all motion-safe:duration-200 ${
                isOpen
                  ? "scale-75 rotate-90 opacity-0"
                  : "scale-100 rotate-0 opacity-100"
              }`}
            />

            <X
              size={28}
              strokeWidth={1.5}
              aria-hidden="true"
              className={`absolute inset-0 motion-safe:transition-all motion-safe:duration-200 ${
                isOpen
                  ? "scale-100 rotate-0 opacity-100"
                  : "scale-75 -rotate-90 opacity-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!isOpen}
        className={`grid bg-[#101010] motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-in-out sm:hidden ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-md px-3 py-3 text-[17px] transition-colors duration-200 ${
                  isActive(link.href)
                    ? "bg-neutral-800 font-semibold text-white"
                    : "text-zinc-400 hover:bg-neutral-900 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

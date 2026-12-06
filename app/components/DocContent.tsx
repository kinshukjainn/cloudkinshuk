"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, ListTree } from "lucide-react";

export type DocHeading = {
  level: 2 | 3;
  text: string;
  id: string;
  number: string;
};

export default function DocContents({ headings }: { headings: DocHeading[] }) {
  const [reading, setReading] = useState({ active: "", progress: 0 });
  const mobileDetails = useRef<HTMLDetailsElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const article = document.getElementById("doc-reading-body");
    if (!article) return;
    const nodes = headings.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = 124;
      const rect = article.getBoundingClientRect();
      const readableHeight = Math.max(
        1,
        rect.height - window.innerHeight + offset,
      );
      const progress = Math.round(
        Math.min(1, Math.max(0, (offset - rect.top) / readableHeight)) * 100,
      );
      let active = "";
      for (const node of nodes) {
        if (node.element.getBoundingClientRect().top <= offset + 4)
          active = node.id;
      }
      if (
        rect.bottom <= window.innerHeight &&
        nodes.length &&
        rect.top <= offset
      ) {
        active = nodes[nodes.length - 1].id;
      }
      setReading((previous) =>
        previous.active === active && previous.progress === progress
          ? previous
          : { active, progress },
      );
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(schedule);
    observer?.observe(article);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headings]);

  const progress = (
    <div className="px-3 pb-3 pt-2">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-neutral-300">
        <span>Reading progress</span>
        <span className="tabular-nums text-[#b1d5ff]">{reading.progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={reading.progress}
        className="h-1 overflow-hidden rounded-sm bg-[#303030]"
      >
        <motion.div
          initial={false}
          animate={{ width: `${reading.progress}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
          className="h-full bg-[#78b4f5]"
        />
      </div>
    </div>
  );

  function links(mobile: boolean) {
    return (
      <nav aria-label="Article contents" className="min-w-0 p-2">
        <ul className="min-w-0 space-y-1">
          {headings.map((heading) => {
            const active = reading.active === heading.id;
            return (
              <li
                key={heading.id}
                className={
                  heading.level === 3
                    ? "ml-4 border-l border-[#303030] pl-2"
                    : "min-w-0"
                }
              >
                <a
                  href={`#${heading.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={
                    mobile
                      ? () => {
                          if (mobileDetails.current)
                            mobileDetails.current.open = false;
                        }
                      : undefined
                  }
                  className={`group relative flex min-h-11 min-w-0 items-start gap-2 rounded-sm border-l-2 px-2 py-2.5 text-sm leading-relaxed transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b1d5ff] ${active ? "border-[#78b4f5] bg-[#182538] text-[#d6eaff]" : "border-transparent text-neutral-300 hover:bg-[#1c1c1c] hover:text-white"}`}
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[#a8ccff]"
                  >
                    {heading.number}
                  </span>
                  <span
                    className={`min-w-0 flex-1 [overflow-wrap:anywhere] ${heading.level === 2 ? "font-medium" : "text-[13px]"}`}
                  >
                    {heading.text}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className={`mt-1 size-3 shrink-0 ${active ? "opacity-100" : "opacity-50 group-hover:opacity-100"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <details
        ref={mobileDetails}
        className="group rounded-md border border-[#292929] bg-[#101010] lg:hidden"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-3 py-2 text-sm font-semibold text-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b1d5ff] [&::-webkit-details-marker]:hidden">
          <ListTree
            aria-hidden="true"
            className="size-4 shrink-0 text-[#b1d5ff]"
          />
          <span className="flex-1">On this page</span>
          <span className="font-normal tabular-nums text-neutral-300">
            {headings.length}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-neutral-300 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <div className="border-t border-[#292929]">{links(true)}</div>
      </details>
      <div className="mt-2 lg:hidden">{progress}</div>
      <div className="hidden max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-y-contain rounded-md border border-[#292929] bg-[#101010] lg:block">
        <div className="flex items-center gap-2 border-b border-[#292929] px-3 py-3.5 text-sm font-semibold text-neutral-100">
          <ListTree
            aria-hidden="true"
            className="size-4 shrink-0 text-[#b1d5ff]"
          />
          <span className="flex-1">On this page</span>
          <span className="text-xs font-normal tabular-nums text-neutral-300">
            {headings.length}
          </span>
        </div>
        {links(false)}
        <div className="border-t border-[#292929] pt-2">{progress}</div>
      </div>
    </aside>
  );
}

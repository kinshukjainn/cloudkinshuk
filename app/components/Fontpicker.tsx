"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { fontOptions } from "./fontoptions";
import { useSiteFont } from "./useSavedchoice";

export default function FontPicker({ className = "" }: { className?: string }) {
  const [activeFont, setFont] = useSiteFont();
  const activeLabel = fontOptions.find((font) => font.id === activeFont)?.label;

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  // While open: start on the current font, and close on a press anywhere else.
  useEffect(() => {
    if (!open) return;

    listRef.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const selectFont = (id: string) => {
    setFont(id);
    close();
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const items = Array.from(event.currentTarget.children) as HTMLElement[];
    const index = items.indexOf(document.activeElement as HTMLElement);
    const last = items.length - 1;
    let next = index;

    if (event.key === "ArrowDown") next = Math.min(index + 1, last);
    else if (event.key === "ArrowUp") next = Math.max(index - 1, 0);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else if (event.key === "Escape") return close();
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (index >= 0) selectFont(fontOptions[index].id);
      return;
    } else if (event.key.length === 1) {
      // Typing a letter jumps to the next font that starts with it.
      const letter = event.key.toLowerCase();
      const order = [...fontOptions.keys()].map(
        (step) => (index + 1 + step) % fontOptions.length,
      );
      next =
        order.find((i) =>
          fontOptions[i].label.toLowerCase().startsWith(letter),
        ) ?? index;
    } else return;

    event.preventDefault();
    items[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      onBlur={(event) => {
        // Tabbing out of the list closes it.
        const goingTo = event.relatedTarget;
        if (goingTo && !event.currentTarget.contains(goingTo)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Change font, current font: ${activeLabel}`}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-end gap-x-1 transition-colors motion-reduce:transition-none ${className} ${
          open ? "text-accent" : "text-body hover:text-heading"
        }`}
      >
        <span aria-hidden="true">Aa</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`size-3.5 shrink-0 transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      {/* Positioned against the header row, not the button: full width on phones,
          a small panel under the button from sm up. It can't run off screen. */}
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Website font"
          onKeyDown={onListKeyDown}
          className="absolute inset-x-5 top-full mt-2 max-h-[min(21rem,calc(100dvh-8rem))] overflow-y-auto overscroll-contain rounded-md border border-line bg-gray-900 p-1 shadow-xl shadow-black/40 [scrollbar-color:var(--color-line-strong)_transparent] [scrollbar-width:thin] sm:left-auto sm:right-6 sm:w-64"
        >
          {fontOptions.map((font) => {
            const selected = font.id === activeFont;
            return (
              <li
                key={font.id}
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                data-font-preview={font.id}
                onClick={() => selectFont(font.id)}
                className={`flex min-h-11 cursor-pointer select-none items-center justify-between gap-x-3 rounded-sm px-3 text-base leading-6 outline-none hover:bg-line focus-visible:bg-line focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                  selected ? "text-accent" : "text-body hover:text-heading"
                }`}
              >
                <span className="truncate">{font.label}</span>
                {selected && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="size-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m3 8.5 3.5 3.5L13 4.5" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

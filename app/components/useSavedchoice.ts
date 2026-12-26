"use client";

import { useEffect, useSyncExternalStore } from "react";
import { DEFAULT_FONT, FONT_STORAGE_KEY, fontOptions } from "./fontoptions";
import { DEFAULT_THEME, THEME_STORAGE_KEY, themeOptions } from "./themeoptions";

/* The visitor's font and theme. The active one lives on <html> as data-font or
   data-theme, which the CSS reads. No attribute means the default.
   localStorage only remembers the choice between visits. */
type Choice = {
  attribute: "font" | "theme";
  storageKey: string;
  defaultId: string;
  options: { id: string }[];
};

const FONT: Choice = {
  attribute: "font",
  storageKey: FONT_STORAGE_KEY,
  defaultId: DEFAULT_FONT,
  options: fontOptions,
};

const THEME: Choice = {
  attribute: "theme",
  storageKey: THEME_STORAGE_KEY,
  defaultId: DEFAULT_THEME,
  options: themeOptions,
};

const CHANGE = "site-choice-change";

function isKnown(choice: Choice, id: string | null | undefined): id is string {
  return choice.options.some((option) => option.id === id);
}

function apply(choice: Choice, id: string | null) {
  const { dataset } = document.documentElement;
  if (isKnown(choice, id) && id !== choice.defaultId) {
    dataset[choice.attribute] = id;
  } else {
    delete dataset[choice.attribute];
  }
  window.dispatchEvent(new Event(CHANGE));
}

function getActive(choice: Choice) {
  const id = document.documentElement.dataset[choice.attribute];
  return isKnown(choice, id) ? id : choice.defaultId;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  return () => window.removeEventListener(CHANGE, onChange);
}

function useSavedChoice(choice: Choice) {
  const active = useSyncExternalStore(
    subscribe,
    () => getActive(choice),
    () => choice.defaultId,
  );

  useEffect(() => {
    // Fallback for when the script in layout.tsx is missing or blocked.
    if (!document.documentElement.dataset[choice.attribute]) {
      try {
        apply(choice, localStorage.getItem(choice.storageKey));
      } catch {
        // Storage is blocked: stay on the default.
      }
    }

    // "storage" fires in the other open tabs, so they change too.
    const onStorage = (event: StorageEvent) => {
      if (event.key === choice.storageKey) apply(choice, event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [choice]);

  const choose = (id: string) => {
    try {
      localStorage.setItem(choice.storageKey, id);
    } catch {
      // Storage is blocked: the choice still applies for this visit.
    }
    apply(choice, id);
  };

  return [active, choose] as const;
}

export const useSiteFont = () => useSavedChoice(FONT);
export const useSiteTheme = () => useSavedChoice(THEME);

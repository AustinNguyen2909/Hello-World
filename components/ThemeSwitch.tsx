"use client";

import { useSyncExternalStore } from "react";

const themes = [
  { value: "light", label: "Light", icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" },
  { value: "system", label: "System", icon: "M4 5h16v11H4zM9 20h6" },
  { value: "dark", label: "Dark", icon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" },
];

// <html data-theme> is the source of truth (no attribute = system); layout.tsx restores it before first paint.
const getTheme = () => document.documentElement.dataset.theme ?? "system";

function subscribe(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}

function setTheme(theme: string) {
  const apply = () => {
    if (theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new Event("themechange"));
  };
  try {
    localStorage.setItem("theme", theme);
  } catch {} // storage blocked: the choice lasts until reload
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
  else document.startViewTransition(apply);
}

export function ThemeSwitch() {
  const current = useSyncExternalStore(subscribe, getTheme, () => "system");
  return (
    <fieldset className="relative flex rounded-full bg-white/15 p-0.5">
      <legend className="sr-only">Theme</legend>
      <span aria-hidden="true" className="theme-thumb absolute h-7 w-8 rounded-full bg-white/25" />
      {themes.map(({ value, label, icon }) => (
        <label key={value} title={label} className="relative flex h-7 w-8 cursor-pointer items-center justify-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-focus">
          <input type="radio" name="theme" value={value} aria-label={label} checked={current === value} onChange={() => setTheme(value)} className="sr-only" />
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        </label>
      ))}
    </fieldset>
  );
}

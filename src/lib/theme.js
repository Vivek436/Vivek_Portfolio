import { useSyncExternalStore } from "react";

// The initial theme is set by an inline script in index.html (before first
// paint, so there is no flash). This module only reads and changes it..
const KEY = "theme";
const EVENT = "themechange";
const COLORS = { dark: "#0b0b0c", light: "#f4f4ef" };

export const getTheme = () => document.documentElement.dataset.theme || "dark";

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* private mode — theme just won't persist */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
  window.dispatchEvent(new Event(EVENT));
}

export const toggleTheme = () => setTheme(getTheme() === "dark" ? "light" : "dark");

const subscribe = (cb) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => "dark");

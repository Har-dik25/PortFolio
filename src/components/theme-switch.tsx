"use client";

import { Moon, Sun } from "lucide-react";

export function toggleTheme() {
  const root = document.documentElement;
  const theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    /* The current tab can still switch. */
  }
}
export function ThemeSwitch() {
  return (
    <button className="theme-switch enhance" onClick={toggleTheme}>
      <span className="show-light">
        <Moon size={18} />
        <span className="sr-only">Use dark theme</span>
      </span>
      <span className="show-dark">
        <Sun size={19} />
        <span className="sr-only">Use light theme</span>
      </span>
    </button>
  );
}

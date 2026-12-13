"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

function subscribeTheme(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function isDark() {
  return document.documentElement.classList.contains("dark");
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);

  useEffect(() => {
    const root = document.documentElement;
    try {
      const saved = localStorage.getItem("theme");
      if (saved) root.classList.toggle("dark", saved === "dark");
    } catch {
    }
  }, []);

  function toggleTheme() {
    const next = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
    }
  }

  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      aria-pressed={dark}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/20 transition-colors duration-300 hover:border-accent hover:text-[#93330e] dark:hover:text-[#ffa06e]"
    >
      <Moon size={17} className="dark:hidden" aria-hidden="true" />
      <Sun size={17} className="hidden dark:block" aria-hidden="true" />
    </button>
  );
}

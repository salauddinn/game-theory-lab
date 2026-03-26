"use client";

import { useEffect, useState } from "react";

function applyTheme(theme: "light" | "dark") {
  const root = document.documentElement;

  root.classList.toggle("light", theme === "light");
  localStorage.setItem("theme", theme);
}

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "light") {
      applyTheme("light");
      setIsLight(true);
      return;
    }

    applyTheme("dark");
    setIsLight(false);
  }, []);

  function toggle() {
    const next = !isLight;
    setIsLight(next);
    applyTheme(next ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-lg p-2 text-lg transition-colors hover:bg-[var(--glass)]"
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
    >
      {isLight ? "🌙" : "☀️"}
    </button>
  );
}

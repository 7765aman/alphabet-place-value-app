"use client";

import { useAppStore } from "@/components/app-providers";

export function ThemeToggle() {
  const { progress, setTheme, hydrated } = useAppStore();
  const theme = hydrated ? progress.theme : "light";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}

import { useState } from "react";

type Theme = "dark" | "light";

export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem("singalong-theme", nextTheme);
    } catch {
      // Switching still works when browser storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "light"}
      aria-label="Tema terang"
      onClick={toggleTheme}
      className="inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full border border-border bg-surface px-4 py-2 text-sm text-primary hover:border-border-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <span aria-hidden="true">{theme === "light" ? "Light" : "Dark"}</span>
      <span
        aria-hidden="true"
        className={`flex h-6 w-11 items-center rounded-full p-1 ${theme === "light" ? "bg-accent" : "bg-border-highlight"}`}
      >
        <span className={`h-4 w-4 rounded-full motion-safe:transition-transform ${theme === "light" ? "translate-x-5 bg-on-accent" : "translate-x-0 bg-primary"}`} />
      </span>
    </button>
  );
}

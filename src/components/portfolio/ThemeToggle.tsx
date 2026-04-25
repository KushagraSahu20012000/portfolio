import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

const STORAGE_KEY = "portfolio-theme-mode";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initialTheme: ThemeMode = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", initialTheme);
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const isLight = theme === "light";
  const next = isLight ? "dark" : "light";

  return (
    <div className="fixed bottom-5 right-5 z-[96]">
      <button
        type="button"
        role="switch"
        aria-checked={isLight}
        onClick={toggleTheme}
        className="relative neu-inset w-[74px] h-10 p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45"
        title={`Switch to ${next} mode`}
        aria-label={`Switch to ${next} mode`}
      >
        <Sun className={`absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 transition-opacity duration-200 ${isLight ? "text-primary opacity-95" : "opacity-45"}`} />
        <Moon className={`absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 transition-opacity duration-200 ${isLight ? "opacity-45" : "text-primary opacity-95"}`} />

        <span
          className={`absolute top-1 left-1 neu-sm w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${isLight ? "translate-x-0" : "translate-x-[34px]"}`}
        >
          {isLight ? <Sun className="w-3.5 h-3.5 text-primary" /> : <Moon className="w-3.5 h-3.5 text-primary" />}
        </span>
      </button>
    </div>
  );
};

export default ThemeToggle;
import { create } from "zustand";
import { AppTheme } from "../types";

interface ThemeState {
  theme: AppTheme;
  toggleTheme: () => void;
  setTheme: (theme: AppTheme) => void;
}

export const useThemeStore = create<ThemeState>((set) => {
  // Initialize from localStorage or system preference
  const getInitialTheme = (): AppTheme => {
    const savedTheme = localStorage.getItem("monsoon-theme") as AppTheme | null;
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return systemPrefersDark ? "dark" : "light";
  };

  const initialTheme = getInitialTheme();
  
  // Apply initial theme immediately
  if (initialTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  return {
    theme: initialTheme,
    toggleTheme: () =>
      set((state) => {
        const nextTheme = state.theme === "light" ? "dark" : "light";
        localStorage.setItem("monsoon-theme", nextTheme);
        if (nextTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        return { theme: nextTheme };
      }),
    setTheme: (theme: AppTheme) =>
      set(() => {
        localStorage.setItem("monsoon-theme", theme);
        if (theme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        return { theme };
      }),
  };
});

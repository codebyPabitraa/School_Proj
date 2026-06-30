import type { SalaryRecord } from "@/types/salary";

const STORAGE_KEY = "school-salary-records";

/**
 * Thin persistence layer around localStorage. Kept isolated from components
 * so the storage mechanism could be swapped out later without UI changes.
 */
export const salaryStorageService = {
  load(): SalaryRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.error("Failed to load salary records from localStorage", err);
      return [];
    }
  },

  save(records: SalaryRecord[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (err) {
      console.error("Failed to save salary records to localStorage", err);
    }
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};

const THEME_KEY = "school-salary-theme";

export const themeStorageService = {
  load(): "light" | "dark" {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  },
  save(theme: "light" | "dark"): void {
    localStorage.setItem(THEME_KEY, theme);
  },
};

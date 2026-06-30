import { useCallback, useEffect, useState } from "react";
import { themeStorageService } from "@/services/storageService";

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => themeStorageService.load());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    themeStorageService.save(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggleTheme };
}

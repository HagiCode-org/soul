import { useEffect, useState } from "react"
import { applyTheme, readThemeMode, resolveTheme, setThemeMode } from "@hagicode/hagilight-core/theme"

export type ThemeMode = "light" | "dark"
const THEME_OPTIONS = { storageKey: "hagisoul-theme", defaultMode: "system" as const }

function getPreferredTheme(): ThemeMode {
  return typeof window === "undefined" ? "light" : resolveTheme(readThemeMode(THEME_OPTIONS) ?? "system")
}

export function useThemeMode() {
  const [theme, setTheme] = useState<ThemeMode>(() => getPreferredTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return {
    theme,
    toggleTheme: () => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark"
      setThemeMode(next, THEME_OPTIONS)
      setTheme(next)
    },
  }
}

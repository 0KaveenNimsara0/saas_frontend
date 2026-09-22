import type { AccentColor,ThemeMode } from "@/features/theme/types"
import React,{ createContext,useContext,useEffect,useState } from "react"

interface ThemeContextType {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  accent: AccentColor
  setAccent: (accent: AccentColor) => void
  isDark: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    return (localStorage.getItem("nexora-theme") as ThemeMode) || "dark"
  })

  const [accent, setAccent] = useState<AccentColor>(() => {
    return (localStorage.getItem("nexora-accent") as AccentColor) || "blue"
  })

  const [isDark, setIsDark] = useState<boolean>(true)

  useEffect(() => {
    const root = document.documentElement

    const applyTheme = () => {
      let darkActive = false
      if (theme === "system") {
        darkActive = window.matchMedia("(prefers-color-scheme: dark)").matches
      } else {
        darkActive = theme === "dark"
      }

      setIsDark(darkActive)
      if (darkActive) {
        root.classList.add("dark")
      } else {
        root.classList.remove("dark")
      }
    }

    applyTheme()
    localStorage.setItem("nexora-theme", theme)

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = () => {
      if (theme === "system") applyTheme()
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-accent", accent)
    localStorage.setItem("nexora-accent", accent)
  }, [accent])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, accent, setAccent, isDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

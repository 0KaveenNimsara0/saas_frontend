import React from "react"
import { Sun, Moon, Laptop, Palette } from "lucide-react"
import { useTheme } from "../../context/ThemeContext"
import { DropdownMenu } from "../ui/DropdownMenu"
import type { ThemeMode, AccentColor } from "../../types"

export function ThemeToggle() {
  const { theme, setTheme, accent, setAccent } = useTheme()

  const themeItems = [
    {
      label: "Light",
      icon: <Sun className="h-3.5 w-3.5" />,
      onClick: () => setTheme("light" as ThemeMode),
    },
    {
      label: "Dark",
      icon: <Moon className="h-3.5 w-3.5" />,
      onClick: () => setTheme("dark" as ThemeMode),
    },
    {
      label: "System",
      icon: <Laptop className="h-3.5 w-3.5" />,
      onClick: () => setTheme("system" as ThemeMode),
    },
    { label: "", divider: true },
    {
      label: "Accent: Blue",
      icon: <span className="h-2.5 w-2.5 rounded-full bg-blue-500 inline-block" />,
      onClick: () => setAccent("blue" as AccentColor),
    },
    {
      label: "Accent: Purple",
      icon: <span className="h-2.5 w-2.5 rounded-full bg-purple-500 inline-block" />,
      onClick: () => setAccent("purple" as AccentColor),
    },
    {
      label: "Accent: Emerald",
      icon: <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block" />,
      onClick: () => setAccent("emerald" as AccentColor),
    },
    {
      label: "Accent: Violet",
      icon: <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 inline-block" />,
      onClick: () => setAccent("violet" as AccentColor),
    },
  ]

  return (
    <DropdownMenu
      trigger={
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          title="Toggle theme & accent"
        >
          {theme === "light" ? (
            <Sun className="h-4 w-4" />
          ) : theme === "dark" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Laptop className="h-4 w-4" />
          )}
        </button>
      }
      items={themeItems}
    />
  )
}

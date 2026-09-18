import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Search, LayoutDashboard, BarChart3, FolderKanban, Users, Sparkles, Sliders, DollarSign, Bell, Shield, BookOpen } from "lucide-react"

export function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        if (isOpen) {
          onClose()
        } else {
          // Open triggered by parent or listener
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const items = [
    { name: "Dashboard Overview", category: "Navigation", icon: <LayoutDashboard className="h-4 w-4" />, path: "/dashboard" },
    { name: "Analytics & Telemetry", category: "Navigation", icon: <BarChart3 className="h-4 w-4" />, path: "/analytics" },
    { name: "Projects & Tasks", category: "Navigation", icon: <FolderKanban className="h-4 w-4" />, path: "/projects" },
    { name: "User Directory & Teams", category: "Navigation", icon: <Users className="h-4 w-4" />, path: "/users" },
    { name: "AI Workspace & Models", category: "Navigation", icon: <Sparkles className="h-4 w-4" />, path: "/ai" },
    { name: "UI Components Library", category: "Developer", icon: <BookOpen className="h-4 w-4" />, path: "/components" },
    { name: "Pricing & Plans", category: "General", icon: <DollarSign className="h-4 w-4" />, path: "/pricing" },
    { name: "Account Settings", category: "Settings", icon: <Sliders className="h-4 w-4" />, path: "/settings" },
    { name: "Security & 2FA", category: "Settings", icon: <Shield className="h-4 w-4" />, path: "/settings" },
  ]

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  )

  const handleSelect = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl overflow-hidden z-10 animate-in zoom-in-95">
        <div className="flex items-center border-b border-border px-3.5">
          <Search className="h-4 w-4 text-muted-foreground mr-2.5" />
          <input
            type="text"
            placeholder="Type a command, page, or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <kbd className="hidden sm:inline-block rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-xs text-muted-foreground">
              No matching pages or commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-foreground hover:bg-muted transition-colors text-left group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

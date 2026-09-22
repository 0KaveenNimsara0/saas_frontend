import React, { useState } from "react"
import { Outlet } from "react-router-dom"
import { Sidebar } from "../components/layout/Sidebar"
import { Navbar } from "../components/layout/Navbar"

export function DashboardLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground antialiased selection:bg-primary/20">
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="shrink-0">
          <Navbar onToggleMobileSidebar={() => setIsMobileOpen(true)} />
        </div>
        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs text-muted-foreground" role="note">
              <span className="font-semibold text-foreground">Demo workspace:</span>{" "}
              all people, metrics, billing records, integrations, and AI responses on these screens are sample data.
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

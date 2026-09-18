import React from "react"
import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  Users,
  Sparkles,
  Sliders,
  Bell,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  BookOpen,
  DollarSign
} from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { Avatar } from "../ui/Avatar"
import { Badge } from "../ui/Badge"
import { cn } from "../../lib/utils"

export function Sidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: {
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
  isMobileOpen: boolean
  setIsMobileOpen: (open: boolean) => void
}) {
  const location = useLocation()
  const { user, logout } = useAuth()

  const mainNav = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Analytics", icon: BarChart3, path: "/analytics" },
    { label: "Projects", icon: FolderKanban, path: "/projects" },
    { label: "Team & Users", icon: Users, path: "/users" },
    { label: "AI Copilot", icon: Sparkles, path: "/ai", badge: "New" },
    { label: "Components", icon: BookOpen, path: "/components" },
    { label: "Pricing", icon: DollarSign, path: "/pricing" },
  ]

  const secondaryNav = [
    { label: "Settings", icon: Sliders, path: "/settings" },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-3.5">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 py-3 mb-4">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
              <Zap className="h-5 w-5" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-base tracking-tight text-foreground">Nexora UI</span>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">Enterprise OS</span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Navigation items */}
        <div className="space-y-1">
          <div className={cn("px-2.5 pb-1.5 text-[11px] font-semibold text-muted-foreground tracking-wider uppercase", isCollapsed && "sr-only")}>
            Platform
          </div>
          {mainNav.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors group relative",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={cn("h-4 w-4 shrink-0 transition-transform group-hover:scale-105", isActive && "text-primary-foreground")} />
                {!isCollapsed && (
                  <span className="flex-1 truncate">{item.label}</span>
                )}
                {!isCollapsed && item.badge && (
                  <Badge variant="purple" className="text-[10px] px-1.5 py-0 h-4">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>

        {/* Workspace & Settings */}
        <div className="mt-6 space-y-1">
          <div className={cn("px-2.5 pb-1.5 text-[11px] font-semibold text-muted-foreground tracking-wider uppercase", isCollapsed && "sr-only")}>
            Workspace
          </div>
          {secondaryNav.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors group",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!isCollapsed && <span className="flex-1 truncate">{item.label}</span>}
              </Link>
            )
          })}
        </div>
      </div>

      {/* User profile footer */}
      <div className="border-t border-border/80 pt-3">
        {user ? (
          <div className="flex items-center justify-between rounded-lg p-2 hover:bg-muted/50 transition-colors">
            <Link to="/settings" className="flex items-center gap-2.5 overflow-hidden">
              <Avatar src={user.avatar} fallback={user.name} size="sm" />
              {!isCollapsed && (
                <div className="flex flex-col overflow-hidden text-left">
                  <span className="truncate text-xs font-semibold text-foreground">{user.name}</span>
                  <span className="truncate text-[11px] text-muted-foreground">{user.email}</span>
                </div>
              )}
            </Link>
            {!isCollapsed && (
              <button
                type="button"
                onClick={logout}
                className="text-muted-foreground hover:text-destructive p-1 rounded transition-colors"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center justify-center w-full py-2 text-xs font-medium rounded-lg bg-primary text-primary-foreground"
          >
            Sign In
          </Link>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col border-r border-border bg-card transition-all duration-300 z-30",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}

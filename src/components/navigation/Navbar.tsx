import { CommandPalette } from "@/components/navigation/CommandPalette"
import { NotificationsPopover } from "@/components/navigation/NotificationsPopover"
import { ThemeToggle } from "@/components/navigation/ThemeToggle"
import { Avatar } from "@/components/ui/Avatar"
import { DropdownMenu } from "@/components/ui/DropdownMenu"
import { useAuth } from "@/features/auth/AuthContext"
import { appConfig } from "@/lib/config"
import { ChevronRight,Menu,Search } from "lucide-react"
import React,{ useState } from "react"
import { Link,useLocation } from "react-router-dom"

export function Navbar({
  onToggleMobileSidebar,
}: {
  onToggleMobileSidebar: () => void
}) {
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuth()

  // Generate breadcrumb path
  const pathSegments = location.pathname.split("/").filter(Boolean)

  const userMenuItems = [
    { label: "Profile & Account", onClick: () => {} },
    { label: "Settings", onClick: () => {} },
    { label: "", divider: true },
    { label: "Log out", destructive: true, onClick: logout },
  ]

  return (
    <>
      <header className="sticky top-0 z-20 flex h-14 w-full items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur-md">
        {/* Left Side: Mobile toggle + Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border lg:hidden text-muted-foreground hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>

          <nav className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/dashboard" className="hover:text-foreground font-medium transition-colors">
              {appConfig.title}
            </Link>
            {pathSegments.map((segment, index) => (
              <React.Fragment key={index}>
                <ChevronRight className="h-3 w-3 text-border" />
                <span className="capitalize font-semibold text-foreground">
                  {segment.replace("-", " ")}
                </span>
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Right Side: Quick Search trigger, Notifications, Theme, User */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsCommandOpen(true)}
            className="flex h-9 items-center gap-2 rounded-lg border border-border bg-background/50 px-3 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all sm:w-56 justify-between"
          >
            <span className="flex items-center gap-1.5">
              <Search className="h-3.5 w-3.5" />
              <span>Search app...</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
              Ctrl K
            </kbd>
          </button>

          <NotificationsPopover />
          <ThemeToggle />

          {user && (
            <DropdownMenu
              trigger={
                <button type="button" className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                  <Avatar src={user.avatar} fallback={user.name} size="sm" />
                </button>
              }
              items={userMenuItems}
            />
          )}
        </div>
      </header>

      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  )
}

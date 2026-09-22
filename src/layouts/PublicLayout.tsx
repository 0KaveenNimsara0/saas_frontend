import { appConfig } from "../lib/config"
import React from "react"
import { Link, Outlet } from "react-router-dom"
import { Zap, Code2, ArrowRight, Menu, X } from "lucide-react"
import { ThemeToggle } from "../components/common/ThemeToggle"
import { Button } from "../components/ui/Button"

export function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const repositoryUrl = appConfig.repositoryUrl

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-primary/20">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25">
              <Zap className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight">{appConfig.title}</span>
              <span className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">Open Source SaaS</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/features" className="hover:text-foreground transition-colors">
              Features
            </Link>
            <Link to="/pricing" className="hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link to="/dashboard" className="hover:text-foreground transition-colors">
              Live Demo
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            {repositoryUrl && (
              <a
                href={repositoryUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="View the source code on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <Code2 className="h-4 w-4" />
              </a>
            )}
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="gap-1.5">
                Launch App <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg text-muted-foreground hover:bg-muted"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border bg-card p-4 space-y-3 animate-in slide-in-from-top-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              Home
            </Link>
            <Link
              to="/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              Features
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              Pricing
            </Link>
            <Link
              to="/components"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              Components
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              Live Demo
            </Link>
            <div className="pt-2 border-t border-border flex items-center gap-2">
              <Link to="/login" className="flex-1">
                <Button variant="outline" size="sm" className="w-full">Sign In</Button>
              </Link>
              <Link to="/dashboard" className="flex-1">
                <Button size="sm" className="w-full">Get Started</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Public Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Zap className="h-4 w-4" />
                </div>
                <span className="font-bold text-sm">{appConfig.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                An open-source React starter with practical dashboard screens, reusable components, and realistic demo states.
              </p>
              <span className="text-[11px] text-muted-foreground">MIT Licensed. Free for commercial use.</span>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider mb-3">Product</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><Link to="/features" className="hover:text-primary">Features</Link></li>
                <li><Link to="/dashboard" className="hover:text-primary">Dashboard</Link></li>
                <li><Link to="/analytics" className="hover:text-primary">Analytics</Link></li>
                <li><Link to="/ai" className="hover:text-primary">AI Copilot</Link></li>
                <li><Link to="/pricing" className="hover:text-primary">Pricing Plans</Link></li>
                <li><Link to="/components" className="hover:text-primary">UI Component Kit</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider mb-3">Resources</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><Link to="/components" className="hover:text-primary">Documentation</Link></li>
                {repositoryUrl && <li><a href={repositoryUrl} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub Repository</a></li>}
                <li><span>Setup guide in README</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-foreground uppercase tracking-wider mb-3">Project</h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>MIT licensed</li>
                <li>Frontend-only demo</li>
                <li>Mock data included</li>
                <li>No account required</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2026 {appConfig.title} contributors. · v{appConfig.version}</p>
            <p className="flex items-center gap-1">
              Made with React 19, TypeScript & Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

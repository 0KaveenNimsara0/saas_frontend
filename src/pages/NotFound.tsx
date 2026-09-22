import { appConfig } from "../lib/config"
import React from "react"
import { Link } from "react-router-dom"
import { AlertTriangle, Home, ArrowLeft } from "lucide-react"
import { Button } from "../components/ui/Button"

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground text-center">
      <div className="h-16 w-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight">404 - Page Not Found</h1>
      <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-md">
        The route or resource you are looking for has been moved, renamed, or does not exist in {appConfig.title}.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link to="/dashboard">
          <Button size="sm" className="gap-2">
            <Home className="h-4 w-4" /> Go to Dashboard
          </Button>
        </Link>
        <Link to="/">
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Landing Page
          </Button>
        </Link>
      </div>
    </div>
  )
}

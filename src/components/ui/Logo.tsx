import React from "react"
import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
  showText?: boolean
  subtitle?: string
}

export function Logo({
  size = "md",
  className,
  showText = true,
  subtitle,
}: LogoProps) {
  const sizeClasses = {
    sm: { box: "h-7 w-7 rounded-lg", icon: "h-3.5 w-3.5", title: "text-sm", sub: "text-[9px]" },
    md: { box: "h-9 w-9 rounded-xl", icon: "h-4.5 w-4.5", title: "text-base", sub: "text-[10px]" },
    lg: { box: "h-11 w-11 rounded-2xl", icon: "h-6 w-6", title: "text-xl", sub: "text-xs" },
  }

  const currentSize = sizeClasses[size]

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Professional Brand Mark Emblem */}
      <div
        className={cn(
          "relative flex items-center justify-center shrink-0 overflow-hidden",
          "bg-linear-to-br from-primary via-indigo-600 to-violet-700",
          "shadow-md shadow-primary/20 ring-1 ring-white/20 dark:ring-white/10",
          currentSize.box
        )}
      >
        {/* Subtle geometric inner glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/25 via-transparent to-transparent pointer-events-none" />

        {/* Clean geometric vector logo (Nexus Prism mark) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn("text-white relative z-10 transition-transform group-hover:scale-105", currentSize.icon)}
        >
          {/* Modern layered faceted polygon mark */}
          <path
            d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12 2.5V21.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M12 12L20 7.2M12 12L4 7.2M12 12L20 16.8M12 12L4 16.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeOpacity="0.65"
          />
          <circle cx="12" cy="12" r="1.75" fill="currentColor" />
        </svg>
      </div>

      {/* Typography with clean tracking and contrast */}
      {showText && (
        <div className="flex flex-col text-left leading-none">
          <div className="flex items-center gap-1">
            <span className={cn("font-bold tracking-tight text-foreground font-sans", currentSize.title)}>
              Nexora
            </span>
            <span className={cn("font-semibold text-primary tracking-tight", currentSize.title)}>
              UI
            </span>
          </div>
          {subtitle && (
            <span className={cn("mt-1 font-semibold uppercase tracking-wider text-muted-foreground/80", currentSize.sub)}>
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

import * as React from "react"
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react"
import { cn } from "../../lib/utils"

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "info" | "success" | "warning" | "destructive"
  title?: string
  onClose?: () => void
}

export function Alert({
  className,
  variant = "info",
  title,
  children,
  onClose,
  ...props
}: AlertProps) {
  const icons = {
    info: <Info className="h-4 w-4 text-blue-500" />,
    success: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    destructive: <AlertCircle className="h-4 w-4 text-destructive" />,
  }

  const styles = {
    info: "bg-blue-500/10 border-blue-500/20 text-foreground",
    success: "bg-emerald-500/10 border-emerald-500/20 text-foreground",
    warning: "bg-amber-500/10 border-amber-500/20 text-foreground",
    destructive: "bg-destructive/10 border-destructive/20 text-foreground",
  }

  return (
    <div
      role="alert"
      className={cn(
        "relative flex w-full gap-3 rounded-lg border p-4 text-sm shadow-xs transition-all",
        styles[variant],
        className
      )}
      {...props}
    >
      <div className="shrink-0 mt-0.5">{icons[variant]}</div>
      <div className="flex-1">
        {title && <h5 className="font-medium leading-none tracking-tight mb-1 text-sm">{title}</h5>}
        <div className="text-xs text-muted-foreground leading-relaxed">{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

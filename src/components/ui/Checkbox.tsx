import { cn } from "@/lib/utils"

export function Checkbox({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  className?: string
}) {
  return (
    <label className={cn("inline-flex items-center gap-2.5 cursor-pointer select-none text-sm text-foreground", className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-background cursor-pointer accent-primary"
      />
      {label && <span>{label}</span>}
    </label>
  )
}


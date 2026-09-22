import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import React,{ useState } from "react";

export function Accordion({
  items,
  className,
}: {
  items: { id: string; title: string; content: React.ReactNode }[]
  className?: string
}) {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || ""])

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <div className={cn("divide-y divide-border rounded-lg border border-border bg-card", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id)
        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between p-4 text-left font-medium text-foreground text-sm hover:text-primary transition-colors"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180 text-primary"
                )}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-4 pt-1 text-xs text-muted-foreground leading-relaxed animate-in fade-in">
                {item.content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

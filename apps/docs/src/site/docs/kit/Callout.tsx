import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

const TONES = {
  info: "bg-primary-soft text-primary-soft-foreground",
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
  danger: "bg-danger-soft text-danger-soft-foreground",
} as const

export function Callout({ tone = "info", title, children }: { tone?: keyof typeof TONES; title?: string; children: ReactNode }) {
  return (
    <aside role="note" className={cn("my-6 rounded-lg px-5 py-4 text-sm leading-relaxed", TONES[tone])}>
      {title && <p className="mb-1 font-semibold">{title}</p>}
      <div className="[&_code]:rounded-sm [&_code]:bg-background/60 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]">{children}</div>
    </aside>
  )
}

import { useState } from "react"
import { cn } from "@/lib/cn"
import { CheckIcon } from "../../icons"
import { useCopy } from "./useCopy"

const CHECKER = "repeating-conic-gradient(var(--ds-surface-3) 0% 25%, var(--ds-surface) 0% 50%) 50% / 12px 12px"

/** Click-to-copy color chip. The value is painted over a checkerboard so alpha colors read correctly. */
export function Swatch({ name, value, className }: { name: string; value: string; className?: string }) {
  const { copied, copy } = useCopy(1200)
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={`${name}: ${value}. Kopyala`}
      className={cn("group flex w-full cursor-pointer flex-col gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
    >
      <span className="relative block h-12 overflow-hidden rounded-md border border-border transition-transform duration-150 ease-out group-active:scale-[0.97]" style={{ background: CHECKER }}>
        <span className="absolute inset-0" style={{ background: value }} />
        <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-white opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
          {copied ? <CheckIcon className="size-4" /> : <span className="text-[11px] font-medium">Kopyala</span>}
        </span>
      </span>
      <span className="block min-w-0">
        <span className="block truncate text-xs font-medium text-foreground">{name}</span>
        <span className="block truncate font-mono text-[11px] text-muted">{copied ? "Kopyalandı" : value}</span>
      </span>
    </button>
  )
}

/** A full primitive scale (blue.50 … blue.900). */
export function Ramp({ name, scale }: { name: string; scale: Record<string, string> }) {
  const [hover, setHover] = useState<string | null>(null)
  return (
    <div className="my-6" onMouseLeave={() => setHover(null)}>
      <h3 className="mb-3 text-sm font-semibold capitalize">{name}</h3>
      <div className="grid grid-cols-5 gap-3 sm:grid-cols-6 md:grid-cols-11" data-hover={hover}>
        {Object.entries(scale).map(([step, value]) => (
          <div key={step} onMouseEnter={() => setHover(step)}>
            <Swatch name={`${name}.${step}`} value={value} />
          </div>
        ))}
      </div>
    </div>
  )
}

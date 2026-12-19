import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const spinnerVariants = cva("animate-spin motion-reduce:animate-none", {
  variants: {
    size: { sm: "size-4", md: "size-6", lg: "size-8" },
    color: { current: "text-current", primary: "text-primary" },
  },
  defaultVariants: { size: "md", color: "current" },
})

export interface SpinnerProps
  extends Omit<ComponentProps<"span">, "color">,
    VariantProps<typeof spinnerVariants> {
  label?: string
}

export function Spinner({ className, size, color, label = "Yükleniyor", ...props }: SpinnerProps) {
  return (
    <span data-slot="spinner" role="status" className="inline-flex" {...props}>
      <svg className={cn(spinnerVariants({ size, color }), className)} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  )
}

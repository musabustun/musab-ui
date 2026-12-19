import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const badgeVariants = cva(
  "inline-flex h-6 items-center justify-center gap-1 rounded-full px-2.5 font-sans text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "",
        success: "",
        warning: "",
        danger: "",
        neutral: "",
      },
      appearance: { soft: "", solid: "" },
    },
    compoundVariants: [
      { variant: "primary", appearance: "soft", className: "bg-primary-soft text-primary-soft-foreground" },
      { variant: "success", appearance: "soft", className: "bg-success-soft text-success-soft-foreground" },
      { variant: "warning", appearance: "soft", className: "bg-warning-soft text-warning-soft-foreground" },
      { variant: "danger", appearance: "soft", className: "bg-danger-soft text-danger-soft-foreground" },
      { variant: "neutral", appearance: "soft", className: "bg-surface-3 text-foreground" },
      { variant: "primary", appearance: "solid", className: "bg-primary text-primary-foreground" },
      { variant: "success", appearance: "solid", className: "bg-success text-success-foreground" },
      { variant: "warning", appearance: "solid", className: "bg-warning text-warning-foreground" },
      { variant: "danger", appearance: "solid", className: "bg-danger text-danger-foreground" },
      { variant: "neutral", appearance: "solid", className: "bg-foreground text-background" },
    ],
    defaultVariants: { variant: "neutral", appearance: "soft" },
  },
)

export interface BadgeProps
  extends ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, appearance, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, appearance }), className)}
      {...props}
    />
  )
}

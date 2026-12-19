import type { ComponentProps, ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const alertVariants = cva("relative flex w-full items-start gap-3 rounded-lg p-4 font-sans text-sm", {
  variants: {
    variant: { primary: "", success: "", warning: "", danger: "", neutral: "" },
    appearance: { soft: "", bordered: "border border-border bg-surface text-foreground" },
  },
  compoundVariants: [
    { variant: "primary", appearance: "soft", className: "bg-primary-soft text-primary-soft-foreground" },
    { variant: "success", appearance: "soft", className: "bg-success-soft text-success-soft-foreground" },
    { variant: "warning", appearance: "soft", className: "bg-warning-soft text-warning-soft-foreground" },
    { variant: "danger", appearance: "soft", className: "bg-danger-soft text-danger-soft-foreground" },
    { variant: "neutral", appearance: "soft", className: "bg-surface-3 text-foreground" },
  ],
  defaultVariants: { variant: "primary", appearance: "soft" },
})

type Variant = NonNullable<VariantProps<typeof alertVariants>["variant"]>

const iconColor: Record<Variant, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  neutral: "text-muted",
}

const iconPaths: Record<Variant, ReactNode> = {
  primary: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  danger: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-6 6M9 9l6 6" />
    </>
  ),
  neutral: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
}

export interface AlertProps extends ComponentProps<"div">, VariantProps<typeof alertVariants> {
  onClose?: () => void
}

export function Alert({ className, variant, appearance, onClose, children, ...props }: AlertProps) {
  const key: Variant = variant ?? "primary"
  const iconClass = appearance === "bordered" ? iconColor[key] : undefined
  return (
    <div data-slot="alert" role="alert" className={cn(alertVariants({ variant, appearance }), className)} {...props}>
      <svg
        className={cn("mt-0.5 size-5 shrink-0", iconClass)}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {iconPaths[key]}
      </svg>
      <div className="min-w-0 flex-1">{children}</div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="-m-1 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm opacity-70 transition duration-150 ease-out hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

export function AlertTitle({ className, ...props }: ComponentProps<"h5">) {
  return <h5 data-slot="alert-title" className={cn("leading-tight font-semibold", className)} {...props} />
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("mt-1 opacity-90", className)} {...props} />
}

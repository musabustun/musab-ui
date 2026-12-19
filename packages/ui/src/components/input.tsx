import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const fieldVariants = cva(
  "w-full rounded-md border border-transparent bg-surface-2 font-sans text-foreground transition duration-150 ease-out placeholder:text-muted hover:bg-surface-3 focus-visible:border-primary focus-visible:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft aria-invalid:border-danger aria-invalid:focus-visible:ring-danger-soft disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export interface InputProps
  extends Omit<ComponentProps<"input">, "size">,
    VariantProps<typeof fieldVariants> {}

export function Input({ className, size, type = "text", ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(fieldVariants({ size }), className)}
      {...props}
    />
  )
}

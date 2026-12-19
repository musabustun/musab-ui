"use client"

import type { ComponentProps } from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md font-sans font-medium whitespace-nowrap transition duration-150 ease-out select-none hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ghost: "bg-transparent text-foreground data-[state=on]:bg-surface-2",
        outline:
          "border border-border-strong bg-transparent text-foreground data-[state=on]:border-primary data-[state=on]:bg-primary-soft data-[state=on]:text-primary-soft-foreground",
      },
      size: {
        sm: "h-8 min-w-8 px-2.5 text-sm",
        md: "h-10 min-w-10 px-3 text-sm",
        lg: "h-12 min-w-12 px-4 text-base",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
)

export interface ToggleProps
  extends ComponentProps<typeof TogglePrimitive.Root>,
    VariantProps<typeof toggleVariants> {}

export function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}

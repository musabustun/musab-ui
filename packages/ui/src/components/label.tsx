"use client"

import type { ComponentProps } from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cn } from "../lib/cn"

export function Label({
  className,
  ...props
}: ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "text-sm leading-none font-medium text-foreground select-none peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

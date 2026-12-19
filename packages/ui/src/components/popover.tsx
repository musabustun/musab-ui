"use client"

import type { ComponentProps } from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cn } from "../lib/cn"
import { OVERLAY_CLASS, OverlayMotionStyles } from "./_overlay-motion"

export const Popover = PopoverPrimitive.Root
export const PopoverTrigger = PopoverPrimitive.Trigger
export const PopoverAnchor = PopoverPrimitive.Anchor
export const PopoverClose = PopoverPrimitive.Close

export function PopoverContent({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <>
      <OverlayMotionStyles />
      <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          OVERLAY_CLASS,
          "z-50 w-72 rounded-lg border border-border bg-surface p-4 text-foreground shadow-lg focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
    </>
  )
}

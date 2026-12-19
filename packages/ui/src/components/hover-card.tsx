"use client"

import type { ComponentProps } from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"
import { cn } from "../lib/cn"
import { OVERLAY_CLASS, OverlayMotionStyles } from "./_overlay-motion"

export const HoverCard = HoverCardPrimitive.Root
export const HoverCardTrigger = HoverCardPrimitive.Trigger

export function HoverCardContent({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <>
      <OverlayMotionStyles />
      <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          OVERLAY_CLASS,
          "z-50 w-80 rounded-lg border border-border bg-surface p-4 text-foreground shadow-lg focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
    </>
  )
}

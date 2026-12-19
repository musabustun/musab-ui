"use client"

import type { ComponentProps } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva } from "class-variance-authority"
import { cn } from "../lib/cn"
import { Button } from "./button"
import { OverlayMotionStyles } from "./_overlay-motion"

export const Drawer = DialogPrimitive.Root
export const DrawerTrigger = DialogPrimitive.Trigger
export const DrawerClose = DialogPrimitive.Close

export type DrawerSide = "top" | "right" | "bottom" | "left"

const drawerVariants = cva(
  "ds-sheet fixed z-50 flex flex-col gap-4 border border-border bg-surface p-6 text-foreground shadow-lg focus-visible:outline-none",
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 h-full w-full max-w-sm border-y-0 border-r-0",
        left: "inset-y-0 left-0 h-full w-full max-w-sm border-y-0 border-l-0",
        top: "inset-x-0 top-0 rounded-b-xl border-t-0",
        bottom: "inset-x-0 bottom-0 rounded-t-xl border-b-0",
      },
    },
    defaultVariants: { side: "right" },
  },
)

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

export function DrawerContent({
  className,
  children,
  side = "right",
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { side?: DrawerSide }) {
  return (
    <DialogPrimitive.Portal>
      <OverlayMotionStyles />
      <DialogPrimitive.Overlay
        data-slot="drawer-overlay"
        className="ds-sheet-overlay fixed inset-0 z-50 bg-overlay backdrop-blur-sm"
      />
      <DialogPrimitive.Content
        data-slot="drawer-content"
        data-side={side}
        className={cn(drawerVariants({ side }), className)}
        {...props}
      >
        {side === "bottom" && (
          <div aria-hidden="true" className="mx-auto -mt-2 h-1.5 w-10 shrink-0 rounded-full bg-surface-3" />
        )}
        {children}
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" size="icon" aria-label="Close" className="absolute top-3 right-3 size-8">
            <CloseIcon />
          </Button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="drawer-header" className={cn("flex flex-col gap-1.5 pr-8", className)} {...props} />
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

export function DrawerTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="drawer-title"
      className={cn("text-lg leading-tight font-semibold", className)}
      {...props}
    />
  )
}

export function DrawerDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-sm text-muted", className)}
      {...props}
    />
  )
}

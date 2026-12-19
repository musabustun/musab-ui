"use client"

import type { ComponentProps } from "react"
import * as MenuPrimitive from "@radix-ui/react-dropdown-menu"
import { cn } from "../lib/cn"
import { OVERLAY_CLASS } from "./_overlay-motion"

export const DropdownMenu = MenuPrimitive.Root
export const DropdownMenuTrigger = MenuPrimitive.Trigger
export const DropdownMenuGroup = MenuPrimitive.Group
export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup
export const DropdownMenuSub = MenuPrimitive.Sub

// Shared class strings (also used by context-menu.tsx).
export const menuContentClass = cn(
  OVERLAY_CLASS,
  "z-50 min-w-48 overflow-hidden rounded-lg border border-border bg-surface p-1.5 text-foreground shadow-lg focus-visible:outline-none",
)

export const menuItemClass = cn(
  "relative flex h-9 cursor-default items-center gap-2 rounded-sm px-2 text-sm outline-none select-none",
  "data-[highlighted]:bg-surface-2 data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  "data-[variant=danger]:text-danger data-[variant=danger]:data-[highlighted]:bg-danger-soft",
  // Danger items bleed to the panel edges (the panel clips them to its radius);
  // as the last item they also fill the bottom padding, so the red strip reaches the edge.
  "data-[variant=danger]:-mx-1.5 data-[variant=danger]:rounded-none data-[variant=danger]:px-3.5",
  "data-[variant=danger]:last:-mb-1.5 data-[variant=danger]:last:h-[2.625rem] data-[variant=danger]:last:pb-1.5",
  "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
)

export const menuLabelClass = "px-2 py-1.5 text-xs font-semibold text-muted"
export const menuSeparatorClass = "-mx-1.5 my-1.5 h-px bg-border"
export const menuShortcutClass =
  "ml-auto rounded-sm font-sans text-xs tracking-wide text-muted"

export type MenuItemVariant = "default" | "danger"

export function MenuCheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MenuDotIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <circle cx="8" cy="8" r="2.5" fill="currentColor" />
    </svg>
  )
}

export function MenuChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="ml-auto size-4 text-muted" aria-hidden="true">
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DropdownMenuContent({
  className,
  sideOffset = 8,
  ...props
}: ComponentProps<typeof MenuPrimitive.Content>) {
  return (
          <MenuPrimitive.Portal>
      <MenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(menuContentClass, className)}
        {...props}
      />
    </MenuPrimitive.Portal>
  )
}

export function DropdownMenuItem({
  className,
  variant = "default",
  inset,
  ...props
}: ComponentProps<typeof MenuPrimitive.Item> & { variant?: MenuItemVariant; inset?: boolean }) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      className={cn(menuItemClass, inset && "pl-8", className)}
      {...props}
    />
  )
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(menuItemClass, "pl-8", className)}
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <MenuCheckIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

export function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuPrimitive.RadioItem>) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(menuItemClass, "pl-8", className)}
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <MenuDotIcon />
        </MenuPrimitive.ItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

export function DropdownMenuLabel({
  className,
  inset,
  ...props
}: ComponentProps<typeof MenuPrimitive.Label> & { inset?: boolean }) {
  return (
    <MenuPrimitive.Label
      data-slot="dropdown-menu-label"
      className={cn(menuLabelClass, inset && "pl-8", className)}
      {...props}
    />
  )
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof MenuPrimitive.Separator>) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(menuSeparatorClass, className)}
      {...props}
    />
  )
}

export function DropdownMenuShortcut({ className, ...props }: ComponentProps<"kbd">) {
  return <kbd data-slot="dropdown-menu-shortcut" className={cn(menuShortcutClass, className)} {...props} />
}

export function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof MenuPrimitive.SubTrigger>) {
  return (
    <MenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn(menuItemClass, "data-[state=open]:bg-surface-2", className)}
      {...props}
    >
      {children}
      <MenuChevronIcon />
    </MenuPrimitive.SubTrigger>
  )
}

export function DropdownMenuSubContent({
  className,
  sideOffset = 10,
  alignOffset = -7,
  ...props
}: ComponentProps<typeof MenuPrimitive.SubContent>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.SubContent
        data-slot="dropdown-menu-sub-content"
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        // Nested panels sit above their parent menu so a flipped submenu is never covered.
        className={cn(menuContentClass, "z-[60]", className)}
        {...props}
      />
    </MenuPrimitive.Portal>
  )
}

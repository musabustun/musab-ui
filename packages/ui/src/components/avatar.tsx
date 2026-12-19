"use client"

import { Children, type ComponentProps } from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

export const avatarVariants = cva("relative inline-flex shrink-0 overflow-hidden rounded-full select-none", {
  variants: {
    size: { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-12 text-base" },
    ring: { true: "ring-2 ring-background", false: "" },
  },
  defaultVariants: { size: "md", ring: false },
})

type AvatarSize = NonNullable<VariantProps<typeof avatarVariants>["size"]>

export interface AvatarProps
  extends ComponentProps<typeof AvatarPrimitive.Root>,
    Omit<VariantProps<typeof avatarVariants>, "ring"> {
  ring?: boolean
}

export function Avatar({ className, size, ring, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn(avatarVariants({ size, ring }), className)} {...props} />
  )
}

export function AvatarImage({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full object-cover", className)} {...props} />
}

export function AvatarFallback({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center bg-primary-soft font-sans font-semibold text-primary-soft-foreground uppercase",
        className,
      )}
      {...props}
    />
  )
}

export interface AvatarGroupProps extends ComponentProps<"div"> {
  max?: number
  size?: AvatarSize
}

export function AvatarGroup({ className, children, max, size = "md", ...props }: AvatarGroupProps) {
  const items = Children.toArray(children)
  const visible = max !== undefined && items.length > max ? items.slice(0, max) : items
  const hidden = items.length - visible.length
  return (
    <div data-slot="avatar-group" className={cn("flex -space-x-2 [&>[data-slot=avatar]]:ring-2 [&>[data-slot=avatar]]:ring-background", className)} {...props}>
      {visible}
      {hidden > 0 && (
        <Avatar size={size} ring>
          <AvatarFallback className="bg-surface-3 text-foreground normal-case">+{hidden}</AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}

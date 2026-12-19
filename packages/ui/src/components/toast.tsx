"use client"

import { useEffect, useState, type ReactNode } from "react"
import * as ToastPrimitive from "@radix-ui/react-toast"
import { cn } from "../lib/cn"
import { OverlayMotionStyles } from "./_overlay-motion"

export type ToastVariant = "default" | "success" | "warning" | "danger"

export interface ToastOptions {
  title: ReactNode
  description?: ReactNode
  variant?: ToastVariant
  action?: { label: string; onClick: () => void }
  duration?: number
}

interface ToastItem extends ToastOptions {
  id: string
}

const MAX_VISIBLE = 3
const DEFAULT_DURATION = 5000

type Listener = (items: readonly ToastItem[]) => void

const listeners = new Set<Listener>()
let items: readonly ToastItem[] = []
let counter = 0

function publish(next: readonly ToastItem[]) {
  items = next
  listeners.forEach((listener) => listener(items))
}

export function toast(options: ToastOptions): string {
  counter += 1
  const id = `toast-${counter}`
  publish([...items, { ...options, id }].slice(-MAX_VISIBLE))
  return id
}

export function dismissToast(id: string) {
  publish(items.filter((item) => item.id !== id))
}

function useToastItems() {
  const [state, setState] = useState<readonly ToastItem[]>(items)
  useEffect(() => {
    listeners.add(setState)
    setState(items)
    return () => {
      listeners.delete(setState)
    }
  }, [])
  return state
}

const VARIANT_ICON_CLASS: Record<ToastVariant, string> = {
  default: "bg-primary-soft text-primary-soft-foreground",
  success: "bg-success-soft text-success-soft-foreground",
  warning: "bg-warning-soft text-warning-soft-foreground",
  danger: "bg-danger-soft text-danger-soft-foreground",
}

const ICON_PATHS: Record<ToastVariant, string> = {
  default: "M8 7.25v4M8 4.75h.01",
  success: "M4.5 8.5l2.5 2.5 4.5-5.5",
  warning: "M8 4.5v4M8 11h.01",
  danger: "M5.5 5.5l5 5M10.5 5.5l-5 5",
}

function VariantIcon({ variant }: { variant: ToastVariant }) {
  return (
    <span
      className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", VARIANT_ICON_CLASS[variant])}
    >
      <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
        <path d={ICON_PATHS[variant]} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function ToastCard({ item }: { item: ToastItem }) {
  const variant = item.variant ?? "default"
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      duration={item.duration ?? DEFAULT_DURATION}
      onOpenChange={(open) => {
        if (!open) dismissToast(item.id)
      }}
      className="ds-toast relative flex items-start gap-3 rounded-lg border border-border bg-surface p-4 pr-10 text-foreground shadow-lg"
    >
      <VariantIcon variant={variant} />
      <div className="grid min-w-0 flex-1 gap-1">
        <ToastPrimitive.Title className="text-sm leading-tight font-semibold">{item.title}</ToastPrimitive.Title>
        {item.description && (
          <ToastPrimitive.Description className="text-sm text-muted">{item.description}</ToastPrimitive.Description>
        )}
        {item.action && (
          <ToastPrimitive.Action altText={item.action.label} asChild>
            <button
              type="button"
              onClick={item.action.onClick}
              className="mt-1 w-fit cursor-pointer rounded-sm text-sm font-semibold text-primary-soft-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {item.action.label}
            </button>
          </ToastPrimitive.Action>
        )}
      </div>
      <ToastPrimitive.Close
        aria-label="Close"
        className="absolute top-3 right-3 flex size-6 cursor-pointer items-center justify-center rounded-sm text-muted transition duration-150 ease-out hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <CloseIcon />
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  )
}

export function Toaster() {
  const list = useToastItems()
  return (
    <ToastPrimitive.Provider swipeDirection="right">
      <OverlayMotionStyles />
      {list.map((item) => (
        <ToastCard key={item.id} item={item} />
      ))}
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className="fixed right-0 bottom-0 z-[100] m-0 flex w-full max-w-sm list-none flex-col gap-2 p-4 outline-none"
      />
    </ToastPrimitive.Provider>
  )
}

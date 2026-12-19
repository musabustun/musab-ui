"use client"

import { createContext, use, type ComponentProps } from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { cn } from "../lib/cn"

type AccordionVariant = "plain" | "splitted"

const VariantContext = createContext<AccordionVariant>("plain")

type AccordionProps = ComponentProps<typeof AccordionPrimitive.Root> & {
  variant?: AccordionVariant
}

export function Accordion({ className, variant = "plain", ...props }: AccordionProps) {
  return (
    <VariantContext value={variant}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-variant={variant}
        className={cn(variant === "splitted" ? "flex flex-col gap-2" : "w-full", className)}
        {...(props as ComponentProps<typeof AccordionPrimitive.Root>)}
      />
    </VariantContext>
  )
}

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  const variant = use(VariantContext)
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        variant === "splitted"
          ? "rounded-lg border border-border bg-surface px-5 shadow-sm"
          : "border-b border-border last:border-b-0",
        className,
      )}
      {...props}
    />
  )
}

function Chevron() {
  return (
    <svg
      className="size-4 shrink-0 text-muted transition-transform duration-200 ease-out"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 cursor-pointer items-center justify-between gap-4 rounded-md py-4 text-left font-sans text-sm font-medium transition duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}
        <Chevron />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm text-muted data-[state=closed]:animate-[ds-accordion-up_200ms_ease-out] data-[state=open]:animate-[ds-accordion-down_200ms_ease-out]"
      {...props}
    >
      <div className={cn("pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

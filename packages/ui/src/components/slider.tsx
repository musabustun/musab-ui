"use client"

import type { ComponentProps } from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cn } from "../lib/cn"

function resolveThumbCount(props: ComponentProps<typeof SliderPrimitive.Root>): number {
  const values = props.value ?? props.defaultValue
  return Array.isArray(values) && values.length > 0 ? values.length : 1
}

export function Slider({ className, ...props }: ComponentProps<typeof SliderPrimitive.Root>) {
  const thumbCount = resolveThumbCount(props)
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex h-5 w-full touch-none items-center select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-surface-3"
      >
        <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }, (_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          data-slot="slider-thumb"
          className="block size-5 cursor-grab rounded-full border border-border bg-thumb shadow-md transition-transform duration-150 ease-out hover:scale-105 active:scale-95 active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

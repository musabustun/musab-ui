"use client"

import type { ComponentProps, ReactNode } from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/cn"

type Color = "primary" | "success" | "warning" | "danger"

const indicatorColor: Record<Color, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
}

const strokeColor: Record<Color, string> = {
  primary: "stroke-primary",
  success: "stroke-success",
  warning: "stroke-warning",
  danger: "stroke-danger",
}

const trackVariants = cva("relative w-full overflow-hidden rounded-full bg-surface-3", {
  variants: { size: { sm: "h-1", md: "h-2", lg: "h-3" } },
  defaultVariants: { size: "md" },
})

export interface ProgressProps
  extends ComponentProps<typeof ProgressPrimitive.Root>,
    VariantProps<typeof trackVariants> {
  color?: Color
  label?: ReactNode
  showValue?: boolean
}

const clamp = (v: number) => Math.min(100, Math.max(0, v))

export function Progress({
  className,
  value,
  size,
  color = "primary",
  label,
  showValue = false,
  ...props
}: ProgressProps) {
  const pct = value == null ? null : clamp(value)
  return (
    <div data-slot="progress-wrapper" className="flex w-full flex-col gap-1.5 font-sans">
      {(label || (showValue && pct !== null)) && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          {showValue && pct !== null && <span className="text-muted">{Math.round(pct)}%</span>}
        </div>
      )}
      <ProgressPrimitive.Root
        data-slot="progress"
        value={pct}
        className={cn(trackVariants({ size }), className)}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn(
            "h-full rounded-full transition-[width] duration-200 ease-out",
            indicatorColor[color],
            pct === null && "w-1/3 animate-pulse",
          )}
          style={pct === null ? undefined : { width: `${pct}%` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}

const ringSizes = { sm: 32, md: 48, lg: 64 } as const
const ringStroke = { sm: 3, md: 4, lg: 5 } as const
const ringText = { sm: "text-[10px]", md: "text-xs", lg: "text-sm" } as const

export interface CircularProgressProps extends Omit<ComponentProps<"div">, "children"> {
  value?: number | null
  size?: keyof typeof ringSizes
  color?: Color
  showValue?: boolean
  label?: string
}

export function CircularProgress({
  className,
  value = null,
  size = "md",
  color = "primary",
  showValue = false,
  label = "İlerleme",
  ...props
}: CircularProgressProps) {
  const dim = ringSizes[size]
  const stroke = ringStroke[size]
  const radius = (dim - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = value == null ? null : clamp(value)
  const dash = pct === null ? circumference * 0.25 : (circumference * pct) / 100
  return (
    <div
      data-slot="circular-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct ?? undefined}
      className={cn("relative inline-flex items-center justify-center font-sans", className)}
      style={{ width: dim, height: dim }}
      {...props}
    >
      <svg
        width={dim}
        height={dim}
        viewBox={`0 0 ${dim} ${dim}`}
        fill="none"
        className={cn("-rotate-90", pct === null && "animate-spin motion-reduce:animate-none")}
        aria-hidden="true"
      >
        <circle cx={dim / 2} cy={dim / 2} r={radius} strokeWidth={stroke} className="stroke-surface-3" />
        <circle
          cx={dim / 2}
          cy={dim / 2}
          r={radius}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          className={cn("transition-[stroke-dasharray] duration-200 ease-out", strokeColor[color])}
        />
      </svg>
      {showValue && pct !== null && (
        <span className={cn("absolute font-medium", ringText[size])}>{Math.round(pct)}%</span>
      )}
    </div>
  )
}

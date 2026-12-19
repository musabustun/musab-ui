import type { ComponentProps } from "react"
import { cn } from "../lib/cn"

export type PageItem = number | "ellipsis-start" | "ellipsis-end"

export interface UsePaginationOptions {
  total: number
  page: number
  siblings?: number
}

/** Pure helper: returns page numbers with ellipsis markers (first and last always shown). */
export function usePagination({ total, page, siblings = 1 }: UsePaginationOptions): PageItem[] {
  const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i)
  if (total <= 0) return []
  const slots = siblings * 2 + 5
  if (total <= slots) return range(1, total)

  const current = Math.min(Math.max(page, 1), total)
  const left = Math.max(current - siblings, 1)
  const right = Math.min(current + siblings, total)
  const showStartEllipsis = left > 3
  const showEndEllipsis = right < total - 2
  const edge = siblings * 2 + 3

  if (!showStartEllipsis) return [...range(1, edge), "ellipsis-end", total]
  if (!showEndEllipsis) return [1, "ellipsis-start", ...range(total - edge + 1, total)]
  return [1, "ellipsis-start", ...range(left, right), "ellipsis-end", total]
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
    </svg>
  )
}

export function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return <nav data-slot="pagination" role="navigation" aria-label="Sayfalama" className={cn("mx-auto flex w-full justify-center", className)} {...props} />
}

export function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("flex items-center gap-1", className)} {...props} />
}

export function PaginationItem(props: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

export interface PaginationLinkProps extends ComponentProps<"a"> {
  isActive?: boolean
  disabled?: boolean
}

const linkBase =
  "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center gap-1 rounded-md px-2 font-sans text-sm font-medium transition duration-150 ease-out select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus aria-disabled:pointer-events-none aria-disabled:opacity-50"

export function PaginationLink({ className, isActive, disabled, ...props }: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        linkBase,
        isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface-2",
        className,
      )}
      {...props}
    />
  )
}

export function PaginationPrevious({ className, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Önceki sayfa" className={cn("px-3", className)} {...props}>
      <Chevron direction="left" />
      <span className="hidden sm:inline">Önceki</span>
    </PaginationLink>
  )
}

export function PaginationNext({ className, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Sonraki sayfa" className={cn("px-3", className)} {...props}>
      <span className="hidden sm:inline">Sonraki</span>
      <Chevron direction="right" />
    </PaginationLink>
  )
}

export function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span data-slot="pagination-ellipsis" aria-hidden="true" className={cn("flex size-9 items-center justify-center text-muted", className)} {...props}>
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M5 12h.01M12 12h.01M19 12h.01" />
      </svg>
      <span className="sr-only">Daha fazla sayfa</span>
    </span>
  )
}

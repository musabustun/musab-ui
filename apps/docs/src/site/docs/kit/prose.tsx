import type { ComponentProps } from "react"
import { Link } from "react-router"
import { cn } from "@/lib/cn"

export function H2({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("mt-14 mb-4 scroll-mt-24 border-t border-border pt-10 text-2xl font-semibold tracking-tight first:mt-0 first:border-0 first:pt-0", className)} {...props} />
}

export function H3({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("mt-8 mb-3 scroll-mt-24 text-lg font-semibold tracking-tight", className)} {...props} />
}

export function P({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("my-4 text-pretty leading-7 text-muted", className)} {...props} />
}

export function Ul({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("my-4 list-disc space-y-2 pl-6 leading-7 text-muted marker:text-border-strong", className)} {...props} />
}

export function Ol({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={cn("my-4 list-decimal space-y-2 pl-6 leading-7 text-muted marker:text-muted", className)} {...props} />
}

export function Strong({ className, ...props }: ComponentProps<"strong">) {
  return <strong className={cn("font-semibold text-foreground", className)} {...props} />
}

export function InlineCode({ className, ...props }: ComponentProps<"code">) {
  return <code className={cn("rounded-sm bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground", className)} {...props} />
}

export function A({ to, className, ...props }: Omit<ComponentProps<typeof Link>, "to"> & { to: string }) {
  return <Link to={to} className={cn("rounded-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus", className)} {...props} />
}

import type { ReactNode } from "react"

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="my-8 list-none space-y-10 border-l border-border pl-8 [counter-reset:step]">{children}</ol>
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="relative [counter-increment:step]">
      <span
        aria-hidden="true"
        className="absolute -left-[calc(2rem+0.8125rem)] top-0 flex size-[26px] items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-foreground before:content-[counter(step)]"
      />
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <div className="mt-2 space-y-3 text-muted [&_p]:leading-7">{children}</div>
    </li>
  )
}

import type { ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { STORYBOOK_URL } from "../../config"
import { ExternalIcon } from "../../icons"

export interface DocHeaderProps {
  title: string
  description: string
  status?: "new" | "beta"
  /** Storybook story id, e.g. "button--default". Adds a link to the story. */
  storyId?: string
  /** Extra badges (e.g. "Radix", "cva"). */
  badges?: string[]
  children?: ReactNode
}

export function DocHeader({ title, description, status, storyId, badges = [], children }: DocHeaderProps) {
  return (
    <header className="mb-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-[2.5rem] sm:leading-tight">{title}</h1>
        {status && <Badge variant={status === "new" ? "success" : "warning"}>{status === "new" ? "Yeni" : "Beta"}</Badge>}
      </div>
      <p className="mt-3 max-w-xl text-lg leading-7 text-pretty text-muted">{description}</p>
      {(badges.length > 0 || storyId) && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {badges.map((b) => <Badge key={b}>{b}</Badge>)}
          {storyId && (
            <a
              href={`${STORYBOOK_URL}?path=/docs/${storyId}`}
              className="inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-primary transition-colors duration-150 ease-out hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Storybook
              <ExternalIcon className="size-3" />
            </a>
          )}
        </div>
      )}
      {children}
    </header>
  )
}

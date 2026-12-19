import { Suspense, useEffect, useRef } from "react"
import { Outlet, useLocation } from "react-router"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/cn"
import { SITE_NAME } from "../config"
import { findByPath } from "../registry"
import { PageNav } from "./PageNav"
import { PageSkeleton } from "./PageSkeleton"
import { SidebarNav } from "./SidebarNav"
import { Toc, useHeadings } from "./Toc"

export function DocsLayout() {
  const { pathname } = useLocation()
  const entry = findByPath(pathname)
  const article = useRef<HTMLElement>(null)
  const headings = useHeadings(article)
  const wide = pathname.replace(/\/+$/, "") === "/components"

  useEffect(() => {
    document.title = entry ? `${entry.title} — ${SITE_NAME}` : wide ? `Component'ler — ${SITE_NAME}` : SITE_NAME
  }, [entry, wide])

  return (
    <div className="mx-auto flex w-full max-w-[90rem] items-start px-4 sm:px-6 lg:px-8">
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 lg:block">
        <ScrollArea className="h-full pt-8 pr-3">
          <SidebarNav />
        </ScrollArea>
      </aside>
      <main id="content" className="min-w-0 flex-1 py-10 sm:py-12 lg:px-10 xl:px-14">
        <article ref={article} className={cn("mx-auto w-full", wide ? "max-w-5xl" : "max-w-[720px]")}>
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
          {entry && <PageNav entry={entry} />}
        </article>
      </main>
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto pt-12 xl:block">
        {!wide && <Toc headings={headings} />}
      </aside>
    </div>
  )
}

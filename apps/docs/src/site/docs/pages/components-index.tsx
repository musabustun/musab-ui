import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import { DocHeader } from "../kit"
import { entriesOf, groupByCategory, hrefOf } from "../../registry"
import { thumbnails } from "./thumbnails"

export default function ComponentsIndex() {
  const groups = groupByCategory(entriesOf("components"))
  return (
    <>
      <DocHeader title="Component'ler" description="Kopyala, yapıştır, sahiplen. Her component canlı örnek, kod ve API ile gelir." />
      <div className="space-y-12">
        {groups.map(({ category, items }) => (
          <section key={category} aria-labelledby={`cat-${category}`}>
            <h2 id={`cat-${category}`} className="mb-4 text-sm font-semibold tracking-tight">
              {category} <span className="ml-1 font-normal text-muted tabular-nums">{items.length}</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    to={hrefOf(entry)}
                    className="group block rounded-lg border border-border bg-surface shadow-sm transition duration-150 ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99]"
                  >
                    <div aria-hidden="true" className="preview-dots pointer-events-none flex h-36 items-center justify-center overflow-hidden rounded-t-lg border-b border-border bg-surface-2/50 p-4">
                      {thumbnails[entry.slug] ?? <span className="text-2xl font-semibold text-muted">{entry.title[0]}</span>}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold">{entry.title}</h3>
                        {entry.status && <Badge variant={entry.status === "new" ? "success" : "warning"} className="h-5 px-2 text-[11px]">{entry.status === "new" ? "Yeni" : "Beta"}</Badge>}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted">{entry.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

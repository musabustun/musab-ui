import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/cn"
import { hrefOf, registry, type RegistryEntry } from "../registry"
import { SearchIcon } from "../icons"

function matches(entry: RegistryEntry, query: string) {
  const q = query.toLocaleLowerCase("tr").trim()
  if (!q) return true
  return [entry.title, entry.description, entry.category, entry.slug].some((t) => t.toLocaleLowerCase("tr").includes(q))
}

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const results = useMemo(() => registry.filter((e) => matches(e, query)).slice(0, 30), [query])

  useEffect(() => {
    if (!open) {
      setQuery("")
      setActive(0)
    }
  }, [open])

  function go(entry: RegistryEntry) {
    onOpenChange(false)
    navigate(hrefOf(entry))
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault()
      go(results[active])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg gap-0 p-0" onKeyDown={onKeyDown}>
        <DialogTitle className="sr-only">Ara</DialogTitle>
        <DialogDescription className="sr-only">Sayfalarda ve component'lerde ara.</DialogDescription>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <SearchIcon className="size-[18px] text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            placeholder="Component veya sayfa ara…"
            aria-label="Ara"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-${results[active].category}-${results[active].slug}` : undefined}
            className="h-14 min-w-0 flex-1 bg-transparent pr-10 text-base text-foreground outline-none placeholder:text-muted"
          />
        </div>
        <ul id="search-results" role="listbox" aria-label="Sonuçlar" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">Sonuç bulunamadı.</li>}
          {results.map((entry, i) => (
            <li
              key={`${entry.category}-${entry.slug}`}
              id={`search-${entry.category}-${entry.slug}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => go(entry)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 transition-colors duration-150 ease-out",
                i === active && "bg-surface-2",
              )}
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{entry.title}</span>
                <span className="block truncate text-xs text-muted">{entry.description}</span>
              </span>
              <Badge className="shrink-0">{entry.category}</Badge>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4 border-t border-border px-4 py-3 text-xs text-muted">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> gezin</span>
          <span className="flex items-center gap-1.5"><Kbd>↵</Kbd> aç</span>
          <span className="flex items-center gap-1.5"><Kbd>esc</Kbd> kapat</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

import { NavLink } from "react-router"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { groupByCategory, hrefOf } from "../registry"

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Dokümantasyon" className="space-y-7 pb-10">
      {groupByCategory().map(({ category, items }) => (
        <div key={category}>
          <h4 className="mb-2 px-3 text-xs font-medium tracking-wide text-muted uppercase">{category}</h4>
          <ul className="space-y-0.5">
            {items.map((entry) => (
              <li key={entry.slug}>
                <NavLink
                  to={hrefOf(entry)}
                  end
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-9 items-center justify-between gap-2 rounded-md px-3 text-sm transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                      isActive ? "bg-primary-soft font-medium text-primary-soft-foreground" : "text-muted hover:bg-surface-2 hover:text-foreground",
                    )
                  }
                >
                  {entry.title}
                  {entry.status && <Badge variant={entry.status === "new" ? "success" : "warning"} className="h-5 px-2 text-[11px]">{entry.status === "new" ? "Yeni" : "Beta"}</Badge>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

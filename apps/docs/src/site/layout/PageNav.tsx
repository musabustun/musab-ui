import { Link } from "react-router"
import { ArrowLeftIcon, ArrowRightIcon } from "../icons"
import { hrefOf, siblings, type RegistryEntry } from "../registry"

const card = "group flex flex-1 flex-col gap-1 rounded-lg border border-border bg-surface p-4 transition duration-150 ease-out hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"

export function PageNav({ entry }: { entry: RegistryEntry }) {
  const { prev, next } = siblings(entry)
  if (!prev && !next) return null
  return (
    <nav aria-label="Sayfa gezintisi" className="mt-16 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row">
      {prev ? (
        <Link to={hrefOf(prev)} className={card}>
          <span className="flex items-center gap-1.5 text-xs text-muted"><ArrowLeftIcon className="size-3.5" />Önceki</span>
          <span className="font-medium">{prev.title}</span>
        </Link>
      ) : <span className="hidden flex-1 sm:block" />}
      {next ? (
        <Link to={hrefOf(next)} className={`${card} sm:items-end sm:text-right`}>
          <span className="flex items-center gap-1.5 text-xs text-muted">Sonraki<ArrowRightIcon className="size-3.5" /></span>
          <span className="font-medium">{next.title}</span>
        </Link>
      ) : <span className="hidden flex-1 sm:block" />}
    </nav>
  )
}

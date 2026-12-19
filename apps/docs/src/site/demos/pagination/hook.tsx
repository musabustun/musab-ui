import { usePagination } from "@/components/ui/pagination"

export default function PaginationHook() {
  const rows = [
    { label: "total 7, page 4", items: usePagination({ total: 7, page: 4 }) },
    { label: "total 20, page 1", items: usePagination({ total: 20, page: 1 }) },
    { label: "total 20, page 10", items: usePagination({ total: 20, page: 10 }) },
    { label: "total 20, page 20", items: usePagination({ total: 20, page: 20 }) },
    { label: "total 20, page 10, siblings 2", items: usePagination({ total: 20, page: 10, siblings: 2 }) },
  ]
  return (
    <div className="flex w-full max-w-md flex-col gap-2 font-mono text-xs">
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-0.5 rounded-md bg-surface-2 px-3 py-2">
          <span className="text-muted">{r.label}</span>
          <span>{r.items.map((i) => (typeof i === "number" ? i : "…")).join("  ")}</span>
        </div>
      ))}
    </div>
  )
}

import { useState } from "react"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  usePagination,
} from "@/components/ui/pagination"

const TOTAL = 20

export default function PaginationBasic() {
  const [page, setPage] = useState(5)
  const items = usePagination({ total: TOTAL, page })
  const go = (n: number) => (e: { preventDefault: () => void }) => {
    e.preventDefault()
    setPage(Math.min(TOTAL, Math.max(1, n)))
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" disabled={page === 1} onClick={go(page - 1)} />
        </PaginationItem>
        {items.map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? (
              <PaginationLink href="#" isActive={item === page} onClick={go(item)}>{item}</PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext href="#" disabled={page === TOTAL} onClick={go(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

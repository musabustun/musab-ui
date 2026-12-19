import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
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

const meta = {
  title: "Gezinme/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ total, initial, siblings }: { total: number; initial: number; siblings?: number }) {
  const [page, setPage] = useState(initial)
  const items = usePagination({ total, page, siblings })
  const go = (n: number) => (e: { preventDefault: () => void }) => {
    e.preventDefault()
    setPage(Math.min(total, Math.max(1, n)))
  }
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" disabled={page === 1} onClick={go(page - 1)} /></PaginationItem>
        {items.map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? (
              <PaginationLink href="#" isActive={item === page} onClick={go(item)}>{item}</PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext href="#" disabled={page === total} onClick={go(page + 1)} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export const Default: Story = { render: () => <Demo total={20} initial={5} /> }
export const Few: Story = { render: () => <Demo total={5} initial={2} /> }
export const FirstPage: Story = { render: () => <Demo total={20} initial={1} /> }
export const LastPage: Story = { render: () => <Demo total={20} initial={20} /> }
export const MoreSiblings: Story = { render: () => <Demo total={30} initial={15} siblings={2} /> }

import { useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const USERS = [
  { name: "Ayşe Yılmaz", email: "ayse@ornek.com", role: "Yönetici", status: "active" },
  { name: "Mert Kaya", email: "mert@ornek.com", role: "Editör", status: "active" },
  { name: "Elif Demir", email: "elif@ornek.com", role: "Editör", status: "pending" },
  { name: "Can Aydın", email: "can@ornek.com", role: "Okuyucu", status: "inactive" },
  { name: "Zeynep Tan", email: "zeynep@ornek.com", role: "Okuyucu", status: "active" },
  { name: "Burak Koç", email: "burak@ornek.com", role: "Editör", status: "pending" },
] as const

const STATUS = {
  active: { label: "Aktif", variant: "success" },
  pending: { label: "Bekliyor", variant: "warning" },
  inactive: { label: "Pasif", variant: "neutral" },
} as const

const PAGE_SIZE = 3
const initials = (name: string) => name.split(" ").map((p) => p[0]).join("")

export default function TableUsers() {
  const [page, setPage] = useState(1)
  const pages = Math.ceil(USERS.length / PAGE_SIZE)
  const rows = USERS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Kullanıcı</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Durum</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((u) => (
            <TableRow key={u.email}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar size="sm"><AvatarFallback>{initials(u.name)}</AvatarFallback></Avatar>
                  <div className="flex flex-col">
                    <span className="font-medium">{u.name}</span>
                    <span className="text-xs text-muted">{u.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>{u.role}</TableCell>
              <TableCell>
                <Badge variant={STATUS[u.status].variant}>{STATUS[u.status].label}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" disabled={page === 1} onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)) }} />
          </PaginationItem>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <PaginationItem key={n}>
              <PaginationLink href="#" isActive={n === page} onClick={(e) => { e.preventDefault(); setPage(n) }}>{n}</PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#" disabled={page === pages} onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(pages, p + 1)) }} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

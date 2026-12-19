import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const INVOICES = [
  { id: "INV-001", method: "Kredi kartı", amount: 250 },
  { id: "INV-002", method: "Havale", amount: 1200 },
  { id: "INV-003", method: "Kredi kartı", amount: 480 },
]

const meta = {
  title: "Gösterim/Table",
  component: Table,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Son faturalar</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Fatura</TableHead>
          <TableHead>Yöntem</TableHead>
          <TableHead className="text-right">Tutar</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {INVOICES.map((i) => (
          <TableRow key={i.id}>
            <TableCell className="font-medium">{i.id}</TableCell>
            <TableCell>{i.method}</TableCell>
            <TableCell className="text-right">₺{i.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Toplam</TableCell>
          <TableCell className="text-right">₺1.930</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const SelectedRow: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow><TableHead>Plan</TableHead><TableHead>Fiyat</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableCell>Başlangıç</TableCell><TableCell>Ücretsiz</TableCell></TableRow>
        <TableRow data-state="selected"><TableCell>Takım</TableCell><TableCell>₺199</TableCell></TableRow>
        <TableRow><TableCell>Kurumsal</TableCell><TableCell>İletişime geç</TableCell></TableRow>
      </TableBody>
    </Table>
  ),
}

export const WithAvatarAndBadge: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow><TableHead>Kullanıcı</TableHead><TableHead>Rol</TableHead><TableHead>Durum</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        {[
          { n: "Ayşe Yılmaz", i: "AY", r: "Yönetici", s: "Aktif", v: "success" },
          { n: "Mert Kaya", i: "MK", r: "Editör", s: "Bekliyor", v: "warning" },
          { n: "Can Aydın", i: "CA", r: "Okuyucu", s: "Pasif", v: "neutral" },
        ].map((u) => (
          <TableRow key={u.n}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar size="sm"><AvatarFallback>{u.i}</AvatarFallback></Avatar>
                <span className="font-medium">{u.n}</span>
              </div>
            </TableCell>
            <TableCell>{u.r}</TableCell>
            <TableCell><Badge variant={u.v as "success" | "warning" | "neutral"}>{u.s}</Badge></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

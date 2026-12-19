import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const INVOICES = [
  { id: "INV-001", method: "Kredi kartı", amount: 250 },
  { id: "INV-002", method: "Havale", amount: 1200 },
  { id: "INV-003", method: "Kredi kartı", amount: 480 },
]

export default function TableBasic() {
  const total = INVOICES.reduce((sum, i) => sum + i.amount, 0)
  return (
    <div className="w-full max-w-xl">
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
              <TableCell className="text-right">₺{i.amount.toLocaleString("tr-TR")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Toplam</TableCell>
            <TableCell className="text-right">₺{total.toLocaleString("tr-TR")}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}

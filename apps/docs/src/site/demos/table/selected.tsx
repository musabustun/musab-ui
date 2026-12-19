import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const ROWS = ["Başlangıç planı", "Takım planı", "Kurumsal plan"]

export default function TableSelected() {
  const [selected, setSelected] = useState<string[]>(["Takım planı"])
  const toggle = (name: string) =>
    setSelected((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]))

  return (
    <div className="w-full max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10"><span className="sr-only">Seç</span></TableHead>
            <TableHead>Plan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((name) => (
            <TableRow key={name} data-state={selected.includes(name) ? "selected" : undefined}>
              <TableCell>
                <Checkbox checked={selected.includes(name)} onCheckedChange={() => toggle(name)} aria-label={`${name} seç`} />
              </TableCell>
              <TableCell className="font-medium">{name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

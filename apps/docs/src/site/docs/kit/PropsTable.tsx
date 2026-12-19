import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { InlineCode } from "./prose"

export interface PropRow {
  name: string
  type: string
  default?: string
  description: string
  required?: boolean
}

export function PropsTable({ rows }: { rows: readonly PropRow[] }) {
  return (
    <div className="my-6">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Prop</TableHead>
            <TableHead>Tip</TableHead>
            <TableHead>Varsayılan</TableHead>
            <TableHead className="min-w-56">Açıklama</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="align-top">
                <InlineCode>{row.name}{row.required ? "*" : ""}</InlineCode>
              </TableCell>
              <TableCell className="align-top font-mono text-xs leading-6 text-muted">{row.type}</TableCell>
              <TableCell className="align-top font-mono text-xs leading-6 text-muted">{row.default ?? "—"}</TableCell>
              <TableCell className="align-top text-muted">{row.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

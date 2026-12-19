import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/table.tsx?raw"
import Basic from "@/site/demos/table/basic"
import basicSrc from "@/site/demos/table/basic.tsx?raw"
import Users from "@/site/demos/table/users"
import usersSrc from "@/site/demos/table/users.tsx?raw"
import Selected from "@/site/demos/table/selected"
import selectedSrc from "@/site/demos/table/selected.tsx?raw"

const usage = `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow><TableHead>Ad</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableCell>Musab</TableCell></TableRow>
      </TableBody>
    </Table>
  )
}`

export default function TablePage() {
  return (
    <ComponentDoc
      slug="table"
      storyId="gösterim-table--docs"
      hero={<ComponentPreview code={basicSrc}><Basic /></ComponentPreview>}
      dependencies={["clsx", "tailwind-merge"]}
      source={source}
      fileName="table.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Kullanıcı listesi" description="Avatar, Badge ve Pagination ile gerçekçi bir liste." code={usersSrc} align="start"><Users /></ComponentPreview>
          <ComponentPreview title="Seçili satır" description='data-state="selected" satırı vurgular. Checkbox ile eşleştir.' code={selectedSrc}><Selected /></ComponentPreview>
        </>
      }
      a11y={[
        "Yerel table, thead, tbody ve th öğeleri kullanılır; ekran okuyucular başlık hücrelerini sütunlarla eşler.",
        "Başlığı görünmeyen sütunlara (örn. seçim kutusu) sr-only bir metin ekle.",
        "Dar ekranda tablo kapsayıcısı yatay kayar; kritik veriyi ilk sütuna koy.",
        "TableCaption tabloya erişilebilir bir ad verir.",
      ]}
      api={[
        { title: "Table", note: "table özellikleri geçerlidir. Kaydırılabilir bir kapsayıcıyla sarılıdır.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "TableHeader / TableBody / TableFooter", note: "thead, tbody ve tfoot özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "TableRow", note: "tr özellikleri geçerlidir. Üzerine gelince vurgulanır.", rows: [
          { name: "data-state", type: '"selected"', description: "Satırı seçili görünüme alır." },
        ] },
        { title: "TableHead / TableCell", note: "th ve td özellikleri geçerlidir (colSpan, scope, vb.).", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "TableCaption", note: "caption özellikleri geçerlidir. Tablonun altında gösterilir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
      ]}
    />
  )
}

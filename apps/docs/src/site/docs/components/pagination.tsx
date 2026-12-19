import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/pagination.tsx?raw"
import Basic from "@/site/demos/pagination/basic"
import basicSrc from "@/site/demos/pagination/basic.tsx?raw"
import Simple from "@/site/demos/pagination/simple"
import simpleSrc from "@/site/demos/pagination/simple.tsx?raw"
import Hook from "@/site/demos/pagination/hook"
import hookSrc from "@/site/demos/pagination/hook.tsx?raw"

const usage = `import {
  Pagination, PaginationContent, PaginationItem, PaginationLink,
  PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
        <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`

export default function PaginationPage() {
  return (
    <ComponentDoc
      slug="pagination"
      storyId="gezinme-pagination--docs"
      hero={<ComponentPreview code={basicSrc}><Basic /></ComponentPreview>}
      dependencies={["clsx", "tailwind-merge"]}
      source={source}
      fileName="pagination.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Basit" description="Az sayfa varsa tüm numaraları elle yaz. Pasif düğme disabled ile." code={simpleSrc}><Simple /></ComponentPreview>
          <ComponentPreview title="usePagination çıktısı" description="Hook yalnızca sayıları ve ellipsis işaretlerini döndürür; ellipsis burada … olarak gösterildi." code={hookSrc}><Hook /></ComponentPreview>
        </>
      }
      a11y={[
        "nav öğesi aria-label=\"Sayfalama\" taşır; geçerli sayfa aria-current=\"page\" alır.",
        "Önceki ve Sonraki düğmelerinin aria-label'ı vardır; dar ekranda yalnız ok görünür.",
        "Devre dışı bağlantı aria-disabled alır ve tıklanamaz. Gerçek gezinme için href'i router bağlantısına çevir.",
      ]}
      api={[
        { title: "Pagination / PaginationContent / PaginationItem", note: "Sırasıyla nav, ul ve li özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "PaginationLink", note: "a özellikleri geçerlidir. PaginationPrevious ve PaginationNext aynı prop'ları alır.", rows: [
          { name: "isActive", type: "boolean", default: "false", description: "Geçerli sayfayı vurgular ve aria-current ekler." },
          { name: "disabled", type: "boolean", default: "false", description: "Bağlantıyı soluklaştırır ve tıklamayı kapatır." },
        ] },
        { title: "PaginationEllipsis", note: "span özellikleri geçerlidir. Gizli bir \"Daha fazla sayfa\" metni taşır.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "usePagination(options)", note: <>İmza: <code>{"usePagination({ total, page, siblings? }): PageItem[]"}</code>. <code>PageItem = number | "ellipsis-start" | "ellipsis-end"</code>. Saf bir yardımcıdır; ilk ve son sayfa her zaman görünür.</>, rows: [
          { name: "total", type: "number", required: true, description: "Toplam sayfa sayısı." },
          { name: "page", type: "number", required: true, description: "Geçerli sayfa (1 tabanlı)." },
          { name: "siblings", type: "number", default: "1", description: "Geçerli sayfanın iki yanında gösterilecek sayfa sayısı." },
        ] },
      ]}
    />
  )
}

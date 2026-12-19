import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/breadcrumb.tsx?raw"
import Basic from "@/site/demos/breadcrumb/basic"
import basicSrc from "@/site/demos/breadcrumb/basic.tsx?raw"
import Collapsed from "@/site/demos/breadcrumb/collapsed"
import collapsedSrc from "@/site/demos/breadcrumb/collapsed.tsx?raw"
import Separator from "@/site/demos/breadcrumb/separator"
import separatorSrc from "@/site/demos/breadcrumb/separator.tsx?raw"

const usage = `import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="/">Ana sayfa</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Ayarlar</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`

export default function BreadcrumbPageDoc() {
  return (
    <ComponentDoc
      slug="breadcrumb"
      storyId="gezinme-breadcrumb--docs"
      hero={<ComponentPreview code={basicSrc}><Basic /></ComponentPreview>}
      dependencies={["@radix-ui/react-slot", "clsx", "tailwind-merge"]}
      source={source}
      fileName="breadcrumb.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Kısaltılmış" description="Uzun yollarda ara adımları BreadcrumbEllipsis ile topla." code={collapsedSrc}><Collapsed /></ComponentPreview>
          <ComponentPreview title="Özel ayırıcı" description="BreadcrumbSeparator'a çocuk vererek varsayılan oku değiştir." code={separatorSrc}><Separator /></ComponentPreview>
        </>
      }
      a11y={[
        "nav aria-label=\"breadcrumb\" taşır ve sıralı liste (ol) kullanır.",
        "Geçerli sayfa BreadcrumbPage ile aria-current=\"page\" alır ve bağlantı olmaz.",
        "Ayırıcılar ve ellipsis ikonu ekran okuyuculardan gizlidir.",
      ]}
      api={[
        { title: "Breadcrumb / BreadcrumbList / BreadcrumbItem", note: "Sırasıyla nav, ol ve li özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "BreadcrumbLink", note: "a özellikleri geçerlidir.", rows: [
          { name: "asChild", type: "boolean", default: "false", description: "Router Link gibi kendi bağlantı bileşenini kullanmak için." },
        ] },
        { title: "BreadcrumbPage", note: "Geçerli sayfa. span özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "BreadcrumbSeparator", note: "li özellikleri geçerlidir.", rows: [
          { name: "children", type: "ReactNode", description: "Verilmezse sağ ok ikonu kullanılır." },
        ] },
        { title: "BreadcrumbEllipsis", note: "span özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
      ]}
    />
  )
}

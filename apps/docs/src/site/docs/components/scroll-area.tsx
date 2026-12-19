import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/scroll-area.tsx?raw"
import Vertical from "@/site/demos/scroll-area/vertical"
import verticalSrc from "@/site/demos/scroll-area/vertical.tsx?raw"
import Horizontal from "@/site/demos/scroll-area/horizontal"
import horizontalSrc from "@/site/demos/scroll-area/horizontal.tsx?raw"

const usage = `import { ScrollArea } from "@/components/ui/scroll-area"

export function Example() {
  return (
    <ScrollArea className="h-60 w-52 rounded-lg border border-border">
      {/* uzun içerik */}
    </ScrollArea>
  )
}`

export default function ScrollAreaPage() {
  return (
    <ComponentDoc
      slug="scroll-area"
      storyId="gösterim-scrollarea--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={verticalSrc}><Vertical /></ComponentPreview>}
      dependencies={["@radix-ui/react-scroll-area", "clsx", "tailwind-merge"]}
      source={source}
      fileName="scroll-area.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Yatay" description="İçeriğe w-max ver; yatay kaydırma çubuğu otomatik görünür." code={horizontalSrc}><Horizontal /></ComponentPreview>
      }
      a11y={[
        "Kaydırma alanı klavyeyle odaklanabilir; ok tuşları, Page Up ve Page Down çalışır.",
        "Alanın boyutunu sınırlamak şart: yükseklik veya genişlik vermezsen kaydırma oluşmaz.",
        "Çubuklar yerel kaydırmanın yerini tutar; dokunmatik cihazlarda yine kaydırılır.",
      ]}
      api={[
        { title: "ScrollArea", note: "Radix ScrollArea.Root özellikleri geçerlidir: type, scrollHideDelay, dir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "ScrollBar", note: "ScrollArea içinde dikey ve yatay olarak zaten eklenir; yalnız özelleştirmek için kullan.", rows: [
          { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Çubuk yönü." },
        ] },
      ]}
    />
  )
}

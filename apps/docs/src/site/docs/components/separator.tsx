import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/separator.tsx?raw"
import Horizontal from "@/site/demos/separator/horizontal"
import horizontalSrc from "@/site/demos/separator/horizontal.tsx?raw"
import Vertical from "@/site/demos/separator/vertical"
import verticalSrc from "@/site/demos/separator/vertical.tsx?raw"

const usage = `import { Separator } from "@/components/ui/separator"

export function Example() {
  return <Separator className="my-4" />
}`

export default function SeparatorPage() {
  return (
    <ComponentDoc
      slug="separator"
      storyId="gösterim-separator--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={horizontalSrc}><Horizontal /></ComponentPreview>}
      dependencies={["@radix-ui/react-separator", "clsx", "tailwind-merge"]}
      source={source}
      fileName="separator.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Dikey" description="Dikey ayırıcı, üst öğenin yüksekliğini alır. Satır içi menülerde işe yarar." code={verticalSrc}><Vertical /></ComponentPreview>
      }
      a11y={[
        "Varsayılan decorative=true: ekran okuyuculardan gizlenir.",
        "Gerçek bir içerik sınırıysa decorative={false} ver; role=separator ve aria-orientation eklenir.",
      ]}
      api={[
        { title: "Separator", note: "Radix Separator.Root özellikleri geçerlidir.", rows: [
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Çizgi yönü." },
          { name: "decorative", type: "boolean", default: "true", description: "true ise erişilebilirlik ağacından çıkar." },
        ] },
      ]}
    />
  )
}

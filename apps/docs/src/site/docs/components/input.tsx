import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/input.tsx?raw"
import Default from "@/site/demos/input/default"
import defaultSrc from "@/site/demos/input/default.tsx?raw"
import Sizes from "@/site/demos/input/sizes"
import sizesSrc from "@/site/demos/input/sizes.tsx?raw"
import States from "@/site/demos/input/states"
import statesSrc from "@/site/demos/input/states.tsx?raw"
import WithLabel from "@/site/demos/input/with-label"
import withLabelSrc from "@/site/demos/input/with-label.tsx?raw"

const usage = `import { Input } from "@/components/ui/input"

export function Example() {
  return <Input type="email" placeholder="ornek@alanadi.com" />
}`

export default function InputPage() {
  return (
    <ComponentDoc
      slug="input"
      storyId="formlar-input--docs"
      badges={["cva"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="input.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Boyutlar" description="Button ile aynı yükseklikler: 32, 40, 48." code={sizesSrc}><Sizes /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="Hatalı durum için aria-invalid kullan. Stil ona bağlıdır." code={statesSrc}><States /></ComponentPreview>
          <ComponentPreview title="Etiket ve ipucu" description="Label'ı htmlFor ile bağla, ipucunu aria-describedby ile ilişkilendir." code={withLabelSrc}><WithLabel /></ComponentPreview>
        </>
      }
      a11y={[
        "Her Input bir Label ile eşleşmeli; placeholder etiket yerine geçmez.",
        "Hata durumunda aria-invalid ver ve mesajı aria-describedby ile bağla.",
        "Odakta kenarlık primary olur ve yumuşak bir halka belirir.",
      ]}
      api={[
        {
          title: "Input",
          note: "Tüm yerel input özellikleri geçerlidir (size dışında; o burada görsel boyuttur).",
          rows: [
            { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Yükseklik ve yazı boyutu." },
            { name: "type", type: "string", default: '"text"', description: "Yerel input tipi." },
            { name: "aria-invalid", type: "boolean", description: "Hata kenarlığını ve halkasını açar." },
          ],
        },
      ]}
    />
  )
}

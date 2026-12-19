import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/textarea.tsx?raw"
import Default from "@/site/demos/textarea/default"
import defaultSrc from "@/site/demos/textarea/default.tsx?raw"
import States from "@/site/demos/textarea/states"
import statesSrc from "@/site/demos/textarea/states.tsx?raw"

const usage = `import { Textarea } from "@/components/ui/textarea"

export function Example() {
  return <Textarea placeholder="Mesajını yaz" rows={4} />
}`

export default function TextareaPage() {
  return (
    <ComponentDoc
      slug="textarea"
      storyId="formlar-textarea--docs"
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["class-variance-authority", "clsx", "tailwind-merge"]}
      requires={["input.tsx"]}
      source={source}
      fileName="textarea.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Durumlar" description="Hata ve devre dışı durumları Input ile aynıdır." code={statesSrc}><States /></ComponentPreview>
      }
      a11y={[
        "Her Textarea bir Label ile eşleşmeli.",
        "Hata mesajını aria-describedby ile bağla ve aria-invalid ver.",
        "Boyutu tarayıcı tutamacıyla değiştirilebilir; en az 6rem yüksekliktedir.",
      ]}
      api={[
        {
          title: "Textarea",
          note: "Input ile aynı alan stilini paylaşır. Tüm yerel textarea özellikleri geçerlidir.",
          rows: [
            { name: "rows", type: "number", description: "Görünür satır sayısı. Verilmezse min-height uygulanır." },
            { name: "aria-invalid", type: "boolean", description: "Hata kenarlığını açar." },
          ],
        },
      ]}
    />
  )
}

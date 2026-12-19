import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/label.tsx?raw"
import Default from "@/site/demos/label/default"
import defaultSrc from "@/site/demos/label/default.tsx?raw"
import WithCheckbox from "@/site/demos/label/with-checkbox"
import withCheckboxSrc from "@/site/demos/label/with-checkbox.tsx?raw"

const usage = `import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <div className="space-y-2">
      <Label htmlFor="name">Ad soyad</Label>
      <Input id="name" />
    </div>
  )
}`

export default function LabelPage() {
  return (
    <ComponentDoc
      slug="label"
      storyId="formlar-label--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-label", "clsx", "tailwind-merge"]}
      source={source}
      fileName="label.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Checkbox ile" description="Etikete tıklamak kutuyu da değiştirir." code={withCheckboxSrc}><WithCheckbox /></ComponentPreview>
      }
      a11y={[
        "htmlFor ile alanın id'sini eşle. Ekran okuyucu etiketi alanla birlikte okur.",
        "Etikete tıklamak ilgili alana odaklanır ya da onu değiştirir.",
        "Kardeş alan peer sınıfıyla devre dışıysa etiket de soluklaşır.",
      ]}
      api={[
        {
          title: "Label",
          note: "Radix Label'ın tüm özelliklerini alır.",
          rows: [
            { name: "htmlFor", type: "string", description: "Bağlanacak alanın id'si." },
            { name: "className", type: "string", description: "Ek sınıflar; tailwind-merge ile birleşir." },
          ],
        },
      ]}
    />
  )
}

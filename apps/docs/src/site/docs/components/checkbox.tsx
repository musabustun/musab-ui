import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/checkbox.tsx?raw"
import Default from "@/site/demos/checkbox/default"
import defaultSrc from "@/site/demos/checkbox/default.tsx?raw"
import States from "@/site/demos/checkbox/states"
import statesSrc from "@/site/demos/checkbox/states.tsx?raw"
import SelectAll from "@/site/demos/checkbox/select-all"
import selectAllSrc from "@/site/demos/checkbox/select-all.tsx?raw"

const usage = `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Koşulları kabul ediyorum</Label>
    </div>
  )
}`

export default function CheckboxPage() {
  return (
    <ComponentDoc
      slug="checkbox"
      storyId="formlar-checkbox--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-checkbox", "clsx", "tailwind-merge"]}
      source={source}
      fileName="checkbox.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Durumlar" description="İşaretsiz, işaretli, belirsiz ve devre dışı." code={statesSrc}><States /></ComponentPreview>
          <ComponentPreview title="Tümünü seç" description="Üst kutu alt kutuların durumunu belirsiz olarak özetler." code={selectAllSrc}><SelectAll /></ComponentPreview>
        </>
      }
      a11y={[
        "Radix, role=checkbox ve aria-checked değerlerini yönetir; belirsiz durum için mixed kullanır.",
        "Space tuşu durumu değiştirir. Etikete tıklamak da kutuyu değiştirir.",
        "Kutu 20px'tir; etiketle birlikte tıklama alanı büyür. Etiketi her zaman bağla.",
      ]}
      api={[
        {
          title: "Checkbox",
          note: "Radix Checkbox.Root'un tüm özelliklerini alır.",
          rows: [
            { name: "checked", type: 'boolean | "indeterminate"', description: "Kontrollü durum. Belirsiz için \"indeterminate\" ver." },
            { name: "defaultChecked", type: "boolean", description: "Kontrolsüz başlangıç durumu." },
            { name: "onCheckedChange", type: "(checked: boolean | \"indeterminate\") => void", description: "Durum değişince çağrılır." },
            { name: "disabled", type: "boolean", default: "false", description: "Etkileşimi kapatır ve opaklığı düşürür." },
          ],
        },
      ]}
    />
  )
}

import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/switch.tsx?raw"
import Default from "@/site/demos/switch/default"
import defaultSrc from "@/site/demos/switch/default.tsx?raw"
import States from "@/site/demos/switch/states"
import statesSrc from "@/site/demos/switch/states.tsx?raw"
import Settings from "@/site/demos/switch/settings"
import settingsSrc from "@/site/demos/switch/settings.tsx?raw"

const usage = `import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Switch id="airplane" />
      <Label htmlFor="airplane">Uçak modu</Label>
    </div>
  )
}`

export default function SwitchPage() {
  return (
    <ComponentDoc
      slug="switch"
      storyId="formlar-switch--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-switch", "clsx", "tailwind-merge"]}
      source={source}
      fileName="switch.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Durumlar" code={statesSrc}><States /></ComponentPreview>
          <ComponentPreview title="Ayar listesi" description="Anında etki eden tercihler için switch, form gönderimi gerektirenler için checkbox." code={settingsSrc}><Settings /></ComponentPreview>
        </>
      }
      a11y={[
        "Radix role=switch ve aria-checked değerlerini yönetir.",
        "Space ve Enter ile değişir.",
        "Her Switch bir Label ile eşleşmeli; yalnızca renk durumu anlatmasın.",
      ]}
      api={[
        {
          title: "Switch",
          note: "Radix Switch.Root'un tüm özelliklerini alır.",
          rows: [
            { name: "checked", type: "boolean", description: "Kontrollü durum." },
            { name: "defaultChecked", type: "boolean", description: "Kontrolsüz başlangıç durumu." },
            { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Durum değişince çağrılır." },
            { name: "disabled", type: "boolean", default: "false", description: "Etkileşimi kapatır." },
          ],
        },
      ]}
    />
  )
}

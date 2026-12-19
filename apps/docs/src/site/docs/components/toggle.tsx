import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/toggle.tsx?raw"
import DefaultDemo from "@/site/demos/toggle/default"
import defaultSrc from "@/site/demos/toggle/default.tsx?raw"
import VariantsDemo from "@/site/demos/toggle/variants"
import variantsSrc from "@/site/demos/toggle/variants.tsx?raw"
import SizesDemo from "@/site/demos/toggle/sizes"
import sizesSrc from "@/site/demos/toggle/sizes.tsx?raw"
import StatesDemo from "@/site/demos/toggle/states"
import statesSrc from "@/site/demos/toggle/states.tsx?raw"

const usage = `import { Toggle } from "@/components/ui/toggle"

export function Example() {
  return (
    <Toggle variant="outline" aria-label="Kalın yazı">
      Kalın
    </Toggle>
  )
}`

export default function TogglePage() {
  return (
    <ComponentDoc
      slug="toggle"
      storyId="formlar-toggle--docs"
      badges={["Radix Toggle","cva"]}
      hero={<ComponentPreview code={defaultSrc}><DefaultDemo /></ComponentPreview>}
      dependencies={["@radix-ui/react-toggle","class-variance-authority","clsx","tailwind-merge"]}
      source={source}
      fileName="toggle.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Varyantlar" description="ghost ve outline. Basılı durum data-state=on ile işaretlenir." code={variantsSrc}><VariantsDemo /></ComponentPreview>
          <ComponentPreview title="Boyutlar" description="32, 40 ve 48 piksel." code={sizesSrc}><SizesDemo /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="Devre dışı." code={statesSrc}><StatesDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Enter ve Space durumu değiştirir.",
        "aria-pressed otomatik güncellenir.",
        "Yalnızca ikon içeriyorsa aria-label ver."
      ]}
      api={[
        {
          title: "Toggle",
          note: "Radix Toggle.Root. Tüm yerel button özellikleri de geçerlidir. toggleVariants dışa aktarılır.",
          rows: [
            {
              "name": "variant",
              "type": "\"ghost\" | \"outline\"",
              "default": "\"ghost\"",
              "description": "Görsel stil."
            },
            {
              "name": "size",
              "type": "\"sm\" | \"md\" | \"lg\"",
              "default": "\"md\"",
              "description": "Yükseklik ve iç boşluk."
            },
            {
              "name": "pressed",
              "type": "boolean",
              "default": "-",
              "description": "Kontrollü basılı durum."
            },
            {
              "name": "defaultPressed",
              "type": "boolean",
              "default": "false",
              "description": "Başlangıç durumu."
            },
            {
              "name": "onPressedChange",
              "type": "(pressed: boolean) => void",
              "default": "-",
              "description": "Durum değişince çağrılır."
            },
            {
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Kilitler."
            }
          ],
        },
      ]}
    />
  )
}

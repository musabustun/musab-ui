import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/toggle-group.tsx?raw"
import SingleDemo from "@/site/demos/toggle-group/single"
import singleSrc from "@/site/demos/toggle-group/single.tsx?raw"
import MultipleDemo from "@/site/demos/toggle-group/multiple"
import multipleSrc from "@/site/demos/toggle-group/multiple.tsx?raw"
import SizesDemo from "@/site/demos/toggle-group/sizes"
import sizesSrc from "@/site/demos/toggle-group/sizes.tsx?raw"
import StatesDemo from "@/site/demos/toggle-group/states"
import statesSrc from "@/site/demos/toggle-group/states.tsx?raw"

const usage = `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Example() {
  return (
    <ToggleGroup type="single" defaultValue="left" variant="outline" aria-label="Hizalama">
      <ToggleGroupItem value="left">Sol</ToggleGroupItem>
      <ToggleGroupItem value="right">Sağ</ToggleGroupItem>
    </ToggleGroup>
  )
}`

export default function ToggleGroupPage() {
  return (
    <ComponentDoc
      slug="toggle-group"
      storyId="formlar-togglegroup--docs"
      badges={["Radix Toggle Group","cva"]}
      hero={<ComponentPreview code={singleSrc}><SingleDemo /></ComponentPreview>}
      dependencies={["@radix-ui/react-toggle-group","class-variance-authority","clsx","tailwind-merge"]}
      source={source}
      fileName="toggle-group.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Çoklu seçim" description="type=multiple ile değer dizisi tutulur." code={multipleSrc}><MultipleDemo /></ComponentPreview>
          <ComponentPreview title="Boyutlar" description="variant ve size grup üzerinden tüm öğelere geçer." code={sizesSrc}><SizesDemo /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="Tek öğeyi ya da tüm grubu kapat." code={statesSrc}><StatesDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Grup tek Tab durağıdır; ok tuşları öğeler arasında gezer (rovingFocus).",
        "single modda öğeler radio gibi, multiple modda toggle gibi duyurulur.",
        "Yalnızca ikon içeren öğelere aria-label ver; gruba da aria-label ekle."
      ]}
      api={[
        {
          title: "ToggleGroup",
          note: "Radix ToggleGroup.Root. variant ve size context ile öğelere geçer.",
          rows: [
            {
              "name": "type",
              "type": "\"single\" | \"multiple\"",
              "default": "-",
              "description": "Seçim kipi (zorunlu)."
            },
            {
              "name": "value",
              "type": "string | string[]",
              "default": "-",
              "description": "Kontrollü değer."
            },
            {
              "name": "defaultValue",
              "type": "string | string[]",
              "default": "-",
              "description": "Başlangıç değeri."
            },
            {
              "name": "onValueChange",
              "type": "(value) => void",
              "default": "-",
              "description": "Değer değişince çağrılır."
            },
            {
              "name": "variant",
              "type": "\"ghost\" | \"outline\"",
              "default": "\"ghost\"",
              "description": "Tüm öğelerin stili."
            },
            {
              "name": "size",
              "type": "\"sm\" | \"md\" | \"lg\"",
              "default": "\"md\"",
              "description": "Tüm öğelerin boyutu."
            },
            {
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Tüm grubu kilitler."
            }
          ],
        },
        {
          title: "ToggleGroupItem",
          note: "Gruptan gelen variant ve size'ı kendi değerleriyle ezebilir.",
          rows: [
            {
              "name": "value",
              "type": "string",
              "default": "-",
              "description": "Öğenin değeri (zorunlu)."
            },
            {
              "name": "variant",
              "type": "\"ghost\" | \"outline\"",
              "default": "grup",
              "description": "Öğeye özel stil."
            },
            {
              "name": "size",
              "type": "\"sm\" | \"md\" | \"lg\"",
              "default": "grup",
              "description": "Öğeye özel boyut."
            },
            {
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Öğeyi kilitler."
            }
          ],
        },
      ]}
    />
  )
}

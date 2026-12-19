import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/radio-group.tsx?raw"
import DefaultDemo from "@/site/demos/radio-group/default"
import defaultSrc from "@/site/demos/radio-group/default.tsx?raw"
import HorizontalDemo from "@/site/demos/radio-group/horizontal"
import horizontalSrc from "@/site/demos/radio-group/horizontal.tsx?raw"
import CardsDemo from "@/site/demos/radio-group/cards"
import cardsSrc from "@/site/demos/radio-group/cards.tsx?raw"
import StatesDemo from "@/site/demos/radio-group/states"
import statesSrc from "@/site/demos/radio-group/states.tsx?raw"

const usage = `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Example() {
  return (
    <RadioGroup defaultValue="a" aria-label="Seçim">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="a" id="a" />
        <Label htmlFor="a">Seçenek A</Label>
      </div>
    </RadioGroup>
  )
}`

export default function RadioGroupPage() {
  return (
    <ComponentDoc
      slug="radio-group"
      storyId="formlar-radiogroup--docs"
      badges={["Radix Radio Group"]}
      hero={<ComponentPreview code={defaultSrc}><DefaultDemo /></ComponentPreview>}
      dependencies={["@radix-ui/react-radio-group","clsx","tailwind-merge"]}
      source={source}
      fileName="radio-group.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Yatay düzen" description="className ile flex kullan, orientation ok tuşu yönünü belirler." code={horizontalSrc}><HorizontalDemo /></ComponentPreview>
          <ComponentPreview title="Kart seçenekler" description="Label'ı sarmalayıcı yap, has-[[data-state=checked]] ile seçili kartı vurgula." code={cardsSrc}><CardsDemo /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="Tek bir seçeneği ya da tüm grubu kapat." code={statesSrc}><StatesDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Grup tek bir Tab durağıdır; ok tuşları seçenekler arasında gezer ve seçer.",
        "Seçili değilse Tab ilk seçeneğe odaklanır.",
        "Her seçeneği Label ile eşle; gruba aria-label ya da başlık ver.",
        "disabled seçenekler odak sırasından çıkar."
      ]}
      api={[
        {
          title: "RadioGroup",
          note: "Radix RadioGroup.Root. Varsayılan olarak grid gap-3 uygular.",
          rows: [
            {
              "name": "value",
              "type": "string",
              "default": "-",
              "description": "Kontrollü değer."
            },
            {
              "name": "defaultValue",
              "type": "string",
              "default": "-",
              "description": "Başlangıç değeri."
            },
            {
              "name": "onValueChange",
              "type": "(value: string) => void",
              "default": "-",
              "description": "Değer değişince çağrılır."
            },
            {
              "name": "orientation",
              "type": "\"horizontal\" | \"vertical\"",
              "default": "-",
              "description": "Ok tuşu yönü."
            },
            {
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Tüm grubu kilitler."
            },
            {
              "name": "required",
              "type": "boolean",
              "default": "false",
              "description": "Form doğrulaması için."
            }
          ],
        },
        {
          title: "RadioGroupItem",
          rows: [
            {
              "name": "value",
              "type": "string",
              "default": "-",
              "description": "Seçeneğin değeri (zorunlu)."
            },
            {
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Seçeneği kilitler."
            },
            {
              "name": "id",
              "type": "string",
              "default": "-",
              "description": "Label htmlFor ile eşlemek için."
            }
          ],
        },
      ]}
    />
  )
}

import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/select.tsx?raw"
import DefaultDemo from "@/site/demos/select/default"
import defaultSrc from "@/site/demos/select/default.tsx?raw"
import SizesDemo from "@/site/demos/select/sizes"
import sizesSrc from "@/site/demos/select/sizes.tsx?raw"
import GroupsDemo from "@/site/demos/select/groups"
import groupsSrc from "@/site/demos/select/groups.tsx?raw"
import StatesDemo from "@/site/demos/select/states"
import statesSrc from "@/site/demos/select/states.tsx?raw"
import FieldDemo from "@/site/demos/select/field"
import fieldSrc from "@/site/demos/select/field.tsx?raw"

const usage = `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Example() {
  return (
    <Select defaultValue="tr">
      <SelectTrigger aria-label="Dil">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="tr">Türkçe</SelectItem>
        <SelectItem value="en">English</SelectItem>
      </SelectContent>
    </Select>
  )
}`

export default function SelectPage() {
  return (
    <ComponentDoc
      slug="select"
      storyId="formlar-select--docs"
      badges={["Radix Select","cva"]}
      hero={<ComponentPreview code={defaultSrc}><DefaultDemo /></ComponentPreview>}
      dependencies={["@radix-ui/react-select","class-variance-authority","clsx","tailwind-merge"]}
      source={source}
      fileName="select.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Boyutlar" description="32, 40 ve 48 piksel yükseklik." code={sizesSrc}><SizesDemo /></ComponentPreview>
          <ComponentPreview title="Gruplar" description="SelectGroup, SelectLabel ve SelectSeparator ile seçenekleri grupla." code={groupsSrc}><GroupsDemo /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="disabled tetikleyiciyi kilitler; aria-invalid danger kenarlığı gösterir." code={statesSrc}><StatesDemo /></ComponentPreview>
          <ComponentPreview title="Field içinde" description="Label ve açıklama ile birlikte." code={fieldSrc}><FieldDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Space, Enter ya da ok tuşları listeyi açar; ok tuşları seçenekler arasında gezer.",
        "Yazarak arama: harflere basınca eşleşen seçeneğe atlar.",
        "Escape listeyi kapatır, odak tetikleyiciye döner.",
        "Tetikleyiciye Label ile htmlFor/id bağla ya da aria-label ver."
      ]}
      api={[
        {
          title: "Select",
          note: "Radix Select.Root. value, defaultValue, onValueChange, open, disabled, required, name özelliklerini alır.",
          rows: [
            {
              "name": "value",
              "type": "string",
              "default": "-",
              "description": "Kontrollü seçili değer."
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
              "name": "disabled",
              "type": "boolean",
              "default": "false",
              "description": "Seçimi kilitler."
            }
          ],
        },
        {
          title: "SelectTrigger",
          note: "Tüm yerel button özellikleri de geçerlidir.",
          rows: [
            {
              "name": "size",
              "type": "\"sm\" | \"md\" | \"lg\"",
              "default": "\"md\"",
              "description": "Yükseklik ve iç boşluk."
            },
            {
              "name": "aria-invalid",
              "type": "boolean",
              "default": "-",
              "description": "danger kenarlığını gösterir."
            }
          ],
        },
        {
          title: "SelectValue",
          rows: [
            {
              "name": "placeholder",
              "type": "ReactNode",
              "default": "-",
              "description": "Değer seçilmediğinde gösterilir."
            }
          ],
        },
        {
          title: "SelectContent",
          rows: [
            {
              "name": "position",
              "type": "\"popper\" | \"item-aligned\"",
              "default": "\"popper\"",
              "description": "Konumlandırma biçimi."
            },
            {
              "name": "sideOffset",
              "type": "number",
              "default": "6",
              "description": "Tetikleyiciye uzaklık (px)."
            }
          ],
        },
        {
          title: "SelectItem",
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
            }
          ],
        },
        {
          title: "SelectGroup, SelectLabel, SelectSeparator",
          note: "Gruplama parçaları; yalnızca className ve yerel özellikler.",
          rows: [],
        },
      ]}
    />
  )
}

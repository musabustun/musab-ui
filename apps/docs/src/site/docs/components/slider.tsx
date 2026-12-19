import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/slider.tsx?raw"
import DefaultDemo from "@/site/demos/slider/default"
import defaultSrc from "@/site/demos/slider/default.tsx?raw"
import RangeDemo from "@/site/demos/slider/range"
import rangeSrc from "@/site/demos/slider/range.tsx?raw"
import ControlledDemo from "@/site/demos/slider/controlled"
import controlledSrc from "@/site/demos/slider/controlled.tsx?raw"
import StatesDemo from "@/site/demos/slider/states"
import statesSrc from "@/site/demos/slider/states.tsx?raw"

const usage = `import { Slider } from "@/components/ui/slider"

export function Example() {
  return <Slider defaultValue={[40]} max={100} step={1} aria-label="Ses" />
}`

export default function SliderPage() {
  return (
    <ComponentDoc
      slug="slider"
      storyId="formlar-slider--docs"
      badges={["Radix Slider"]}
      hero={<ComponentPreview code={defaultSrc}><DefaultDemo /></ComponentPreview>}
      dependencies={["@radix-ui/react-slider","clsx","tailwind-merge"]}
      source={source}
      fileName="slider.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Aralık" description="Birden fazla değer verirsen her biri için bir tutamaç çizilir." code={rangeSrc}><RangeDemo /></ComponentPreview>
          <ComponentPreview title="Kontrollü" description="value ve onValueChange ile değeri dışarıda tut." code={controlledSrc}><ControlledDemo /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="Devre dışı ve adımlı." code={statesSrc}><StatesDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Ok tuşları step kadar, PageUp/PageDown daha büyük adımla, Home/End uçlara gider.",
        "Her tutamaç role=slider ve aria-valuenow taşır.",
        "Görünür etiket yoksa aria-label ver.",
        "Dokunmatikte touch-none ile kaydırma çakışması önlenir."
      ]}
      api={[
        {
          title: "Slider",
          note: "Radix Slider.Root. Tutamaç sayısı value ya da defaultValue dizisinin uzunluğundan çıkar.",
          rows: [
            {
              "name": "value",
              "type": "number[]",
              "default": "-",
              "description": "Kontrollü değerler."
            },
            {
              "name": "defaultValue",
              "type": "number[]",
              "default": "[0]",
              "description": "Başlangıç değerleri."
            },
            {
              "name": "onValueChange",
              "type": "(value: number[]) => void",
              "default": "-",
              "description": "Sürükleme sırasında çağrılır."
            },
            {
              "name": "onValueCommit",
              "type": "(value: number[]) => void",
              "default": "-",
              "description": "Bırakınca çağrılır."
            },
            {
              "name": "min",
              "type": "number",
              "default": "0",
              "description": "En küçük değer."
            },
            {
              "name": "max",
              "type": "number",
              "default": "100",
              "description": "En büyük değer."
            },
            {
              "name": "step",
              "type": "number",
              "default": "1",
              "description": "Adım."
            },
            {
              "name": "minStepsBetweenThumbs",
              "type": "number",
              "default": "0",
              "description": "Tutamaçlar arası en az adım."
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

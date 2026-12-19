import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/accordion.tsx?raw"
import Single from "@/site/demos/accordion/single"
import singleSrc from "@/site/demos/accordion/single.tsx?raw"
import Splitted from "@/site/demos/accordion/splitted"
import splittedSrc from "@/site/demos/accordion/splitted.tsx?raw"
import Multiple from "@/site/demos/accordion/multiple"
import multipleSrc from "@/site/demos/accordion/multiple.tsx?raw"

const usage = `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Example() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="a">
        <AccordionTrigger>Soru</AccordionTrigger>
        <AccordionContent>Cevap</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

export default function AccordionPage() {
  return (
    <ComponentDoc
      slug="accordion"
      storyId="gösterim-accordion--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={singleSrc}><Single /></ComponentPreview>}
      dependencies={["@radix-ui/react-accordion", "clsx", "tailwind-merge"]}
      requires={["accordion.css"]}
      source={source}
      fileName="accordion.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Splitted" description="Her madde kendi kartında. variant=splitted." code={splittedSrc}><Splitted /></ComponentPreview>
          <ComponentPreview title="Birden çok açık" description="type=multiple ile birden fazla madde aynı anda açık kalır." code={multipleSrc}><Multiple /></ComponentPreview>
        </>
      }
      a11y={[
        "Radix, tetikleyiciyi button olarak ve başlığın içinde üretir; aria-expanded ve aria-controls otomatik gelir.",
        "Klavye: Enter ve Space açar kapatır, ok tuşları maddeler arasında gezer, Home ve End uçlara gider.",
        "Animasyon süresi 200ms. prefers-reduced-motion açıkken accordion.css animasyonu kaldırır.",
      ]}
      api={[
        {
          title: "Accordion",
          note: "Radix Accordion.Root özellikleri geçerlidir: type, value, defaultValue, onValueChange, collapsible.",
          rows: [
            { name: "type", type: '"single" | "multiple"', required: true, description: "Aynı anda bir veya birden çok madde." },
            { name: "collapsible", type: "boolean", default: "false", description: "Yalnızca single için: açık maddenin kapatılmasına izin verir." },
            { name: "variant", type: '"plain" | "splitted"', default: '"plain"', description: "Çizgiyle ayrılmış liste veya ayrı kartlar." },
          ],
        },
        { title: "AccordionItem", rows: [{ name: "value", type: "string", required: true, description: "Maddenin benzersiz değeri." }, { name: "disabled", type: "boolean", default: "false", description: "Maddeyi devre dışı bırakır." }] },
        { title: "AccordionTrigger", note: "Başlık düğmesi. Sağdaki ok kendiliğinden döner.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "AccordionContent", note: "Açılan içerik. className iç sarmalayıcıya uygulanır.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
      ]}
    />
  )
}

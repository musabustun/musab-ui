import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/collapsible.tsx?raw"
import Basic from "@/site/demos/collapsible/basic"
import basicSrc from "@/site/demos/collapsible/basic.tsx?raw"
import Open from "@/site/demos/collapsible/open"
import openSrc from "@/site/demos/collapsible/open.tsx?raw"

const usage = `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Detaylar</CollapsibleTrigger>
      <CollapsibleContent>Gizli içerik</CollapsibleContent>
    </Collapsible>
  )
}`

export default function CollapsiblePage() {
  return (
    <ComponentDoc
      slug="collapsible"
      storyId="gösterim-collapsible--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={basicSrc}><Basic /></ComponentPreview>}
      dependencies={["@radix-ui/react-collapsible"]}
      source={source}
      fileName="collapsible.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Başlangıçta açık" description="Kontrolsüz kullanım: defaultOpen yeterli. Hero örneği open ve onOpenChange ile kontrollüdür." code={openSrc}><Open /></ComponentPreview>
      }
      a11y={[
        "Tetikleyici aria-expanded ve aria-controls alır; içerik kapalıyken DOM dışında kalır.",
        "Tetikleyici olarak Button kullanıyorsan asChild ver, iç içe düğme oluşmasın.",
        "Birden çok madde ve ortak durum gerekiyorsa Accordion'u tercih et.",
      ]}
      api={[
        { title: "Collapsible", note: "Radix Collapsible.Root özellikleri geçerlidir.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Başlangıçta açık mı." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Durum değişince çağrılır." },
          { name: "disabled", type: "boolean", default: "false", description: "Etkileşimi kapatır." },
        ] },
        { title: "CollapsibleTrigger", note: "Radix Collapsible.Trigger. asChild destekler.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "CollapsibleContent", note: "Radix Collapsible.Content. forceMount destekler.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
      ]}
    />
  )
}

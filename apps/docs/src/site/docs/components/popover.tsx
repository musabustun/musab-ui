import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/popover.tsx?raw"
import Default from "@/site/demos/popover/default"
import defaultSrc from "@/site/demos/popover/default.tsx?raw"
import Sides from "@/site/demos/popover/sides"
import sidesSrc from "@/site/demos/popover/sides.tsx?raw"
import Close from "@/site/demos/popover/close"
import closeSrc from "@/site/demos/popover/close.tsx?raw"

const usage = `import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button>Aç</Button></PopoverTrigger>
      <PopoverContent>İçerik</PopoverContent>
    </Popover>
  )
}`

export default function PopoverPage() {
  return (
    <ComponentDoc
      slug="popover"
      storyId="katmanlar-popover--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-popover", "clsx", "tailwind-merge"]}
      requires={["_overlay-motion.tsx"]}
      source={source}
      fileName="popover.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Yönler" description="side ve align ile konumu belirle." code={sidesSrc}><Sides /></ComponentPreview>
          <ComponentPreview title="PopoverClose" description="İçerideki bir düğme paneli kapatsın." code={closeSrc}><Close /></ComponentPreview>
        </>
      }
      a11y={[
        "Tetikleyici aria-haspopup, aria-expanded ve aria-controls alır.",
        "Açılınca odak panele geçer. Kapanınca tetikleyiciye geri döner.",
        "Esc veya dışarı tıklama kapatır.",
        "Panel içinde formlar için Tab sırası doğaldır. Odak panelin dışına çıkınca panel kapanmaz, dışarı tıklayınca kapanır.",
        "Animasyonlar prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "Popover", note: "Radix Popover.Root özelliklerini alır.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
          { name: "modal", type: "boolean", default: "false", description: "Dışarıyı etkileşime kapatır." },
        ] },
        { title: "PopoverTrigger, PopoverClose", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini kullan." }] },
        { title: "PopoverAnchor", note: "Paneli tetikleyiciden başka bir elemente hizalamak için.", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini çıpa yap." }] },
        { title: "PopoverContent", rows: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Açılma yönü." },
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Tetikleyiciye göre hizalama." },
          { name: "sideOffset", type: "number", default: "8", description: "Tetikleyiciye uzaklık (px)." },
          { name: "className", type: "string", description: "Ek sınıflar (varsayılan w-72)." },
        ] },
      ]}
    />
  )
}

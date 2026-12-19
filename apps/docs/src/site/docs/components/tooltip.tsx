import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/tooltip.tsx?raw"
import Default from "@/site/demos/tooltip/default"
import defaultSrc from "@/site/demos/tooltip/default.tsx?raw"
import Sides from "@/site/demos/tooltip/sides"
import sidesSrc from "@/site/demos/tooltip/sides.tsx?raw"
import IconButton from "@/site/demos/tooltip/icon-button"
import iconButtonSrc from "@/site/demos/tooltip/icon-button.tsx?raw"

const usage = `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

// Wrap your app (or a section) in TooltipProvider once.
export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button>Üzerine gel</Button></TooltipTrigger>
        <TooltipContent>İpucu metni</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`

export default function TooltipPage() {
  return (
    <ComponentDoc
      slug="tooltip"
      storyId="katmanlar-tooltip--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-tooltip", "clsx", "tailwind-merge"]}
      requires={["_overlay-motion.tsx"]}
      source={source}
      fileName="tooltip.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Yönler" description="side ile dört yönden birini seç. Yer yetmezse Radix otomatik çevirir." code={sidesSrc}><Sides /></ComponentPreview>
          <ComponentPreview title="İkon düğmesi" description="Etiketi olmayan düğmeler için kısayolla birlikte ipucu." code={iconButtonSrc}><IconButton /></ComponentPreview>
        </>
      }
      a11y={[
        "Tooltip klavye odağında da açılır. Tab ile tetikleyiciye gelince görünür, Esc kapatır.",
        "İçerik role=\"tooltip\" olur ve tetikleyiciye aria-describedby ile bağlanır.",
        "Tooltip yalnızca ek bilgi içindir. İkon düğmelerde yine de aria-label ver.",
        "Dokunmatik cihazlarda hover yoktur. Kritik bilgiyi tooltip'e koyma.",
        "Animasyonlar prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "TooltipProvider", note: "Uygulamada bir kez sar. Radix Tooltip.Provider özelliklerini alır.", rows: [
          { name: "delayDuration", type: "number", default: "200", description: "Açılmadan önceki bekleme (ms)." },
          { name: "skipDelayDuration", type: "number", default: "300", description: "Kısa süre içinde ikinci tooltip'e geçerken beklemeyi atlar." },
        ] },
        { title: "Tooltip", note: "Radix Tooltip.Root özelliklerini alır.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
        ] },
        { title: "TooltipTrigger", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini tetikleyici yap." }] },
        { title: "TooltipContent", note: "Portal, ok ve animasyonu kendisi getirir.", rows: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Açılma yönü." },
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Tetikleyiciye göre hizalama." },
          { name: "sideOffset", type: "number", default: "6", description: "Tetikleyiciye uzaklık (px)." },
          { name: "className", type: "string", description: "Ek sınıflar." },
        ] },
      ]}
    />
  )
}

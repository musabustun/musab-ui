import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/hover-card.tsx?raw"
import Default from "@/site/demos/hover-card/default"
import defaultSrc from "@/site/demos/hover-card/default.tsx?raw"
import Delays from "@/site/demos/hover-card/delays"
import delaysSrc from "@/site/demos/hover-card/delays.tsx?raw"

const usage = `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild><a href="/musab">@musab</a></HoverCardTrigger>
      <HoverCardContent>Profil önizlemesi</HoverCardContent>
    </HoverCard>
  )
}`

export default function HoverCardPage() {
  return (
    <ComponentDoc
      slug="hover-card"
      storyId="katmanlar-hovercard--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-hover-card", "clsx", "tailwind-merge"]}
      requires={["_overlay-motion.tsx"]}
      source={source}
      fileName="hover-card.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Gecikmeler" description="openDelay ve closeDelay ile açılış hızını ayarla." code={delaysSrc}><Delays /></ComponentPreview>
      }
      a11y={[
        "Hover kart yalnızca fareyle ve klavye odağıyla açılır. Dokunmatik cihazlarda açılmaz.",
        "Bu yüzden kart, asıl bilginin tek kaynağı olmamalı. Bağlantının kendisi aynı içeriğe götürsün.",
        "Tetikleyici odaklanınca kart açılır, odak çıkınca kapanır.",
        "Animasyonlar prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "HoverCard", note: "Radix HoverCard.Root özelliklerini alır.", rows: [
          { name: "openDelay", type: "number", default: "700", description: "Açılmadan önceki bekleme (ms)." },
          { name: "closeDelay", type: "number", default: "300", description: "Kapanmadan önceki bekleme (ms)." },
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
        ] },
        { title: "HoverCardTrigger", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini tetikleyici yap." }] },
        { title: "HoverCardContent", rows: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Açılma yönü." },
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Tetikleyiciye göre hizalama." },
          { name: "sideOffset", type: "number", default: "8", description: "Tetikleyiciye uzaklık (px)." },
          { name: "className", type: "string", description: "Ek sınıflar (varsayılan w-80)." },
        ] },
      ]}
    />
  )
}

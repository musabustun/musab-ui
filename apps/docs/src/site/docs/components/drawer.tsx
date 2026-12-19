import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/drawer.tsx?raw"
import Default from "@/site/demos/drawer/default"
import defaultSrc from "@/site/demos/drawer/default.tsx?raw"
import Sides from "@/site/demos/drawer/sides"
import sidesSrc from "@/site/demos/drawer/sides.tsx?raw"

const usage = `import {
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter,
  DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button>Aç</Button></DrawerTrigger>
      <DrawerContent side="right">
        <DrawerHeader>
          <DrawerTitle>Başlık</DrawerTitle>
          <DrawerDescription>Açıklama</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="ghost">Kapat</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`

export default function DrawerPage() {
  return (
    <ComponentDoc
      slug="drawer"
      storyId="katmanlar-drawer--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-dialog", "class-variance-authority", "clsx", "tailwind-merge"]}
      requires={["button.tsx", "_overlay-motion.tsx"]}
      source={source}
      fileName="drawer.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Dört kenar" description="side ile panelin hangi kenardan kayacağını seç. Alt panelde tutma çubuğu çıkar." code={sidesSrc}><Sides /></ComponentPreview>
      }
      a11y={[
        "Drawer bir Radix Dialog'dur. Odak panelin içinde tutulur, kapanınca tetikleyiciye döner.",
        "Esc veya arka plana tıklamak kapatır. Sağ üstte ayrıca bir kapat düğmesi vardır.",
        "DrawerTitle ve DrawerDescription ekran okuyucuya bağlanır. Başlığı gizlemek istersen sr-only ver, kaldırma.",
        "Panel açıkken arka plan kaydırılamaz ve okuyucudan gizlenir.",
        "Kayma animasyonu prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "Drawer", note: "Radix Dialog.Root özelliklerini alır.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
          { name: "modal", type: "boolean", default: "true", description: "Dışarıyı etkileşime kapatır." },
        ] },
        { title: "DrawerContent", note: "Overlay, animasyon ve kapat düğmesini kendisi getirir.", rows: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: "Panelin kayacağı kenar." },
          { name: "className", type: "string", description: "Genişlik gibi ayarlar için (yan paneller max-w-sm)." },
          { name: "onEscapeKeyDown", type: "(event: KeyboardEvent) => void", description: "Kapanmayı engellemek için preventDefault çağır." },
        ] },
        { title: "DrawerTrigger, DrawerClose", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini kullan." }] },
        { title: "DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
      ]}
    />
  )
}

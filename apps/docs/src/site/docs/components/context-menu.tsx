import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/context-menu.tsx?raw"
import Default from "@/site/demos/context-menu/default"
import defaultSrc from "@/site/demos/context-menu/default.tsx?raw"
import Options from "@/site/demos/context-menu/options"
import optionsSrc from "@/site/demos/context-menu/options.tsx?raw"

const usage = `import {
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="h-40 w-72 rounded-lg border">Sağ tıkla</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Kopyala</ContextMenuItem>
        <ContextMenuItem variant="danger">Sil</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`

export default function ContextMenuPage() {
  return (
    <ComponentDoc
      slug="context-menu"
      storyId="katmanlar-contextmenu--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-context-menu", "clsx", "tailwind-merge"]}
      requires={["dropdown-menu.tsx", "_overlay-motion.tsx"]}
      source={source}
      fileName="context-menu.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Seçenekler ve alt menü" description="Onay kutusu, radyo grubu ve iç içe menü." code={optionsSrc}><Options /></ComponentPreview>
      }
      a11y={[
        "Fareyle sağ tık, dokunmatikte uzun basma açar. Klavyede Shift + F10 veya Menü tuşu açar.",
        "Gezinme dropdown menü ile aynıdır: ok tuşları, Home, End, harf yazarak arama.",
        "Esc kapatır ve odak tetikleyiciye döner.",
        "Menüdeki her eylemin menü dışında da bir yolu olsun. Bağlam menüsü tek erişim yolu olmamalı.",
      ]}
      api={[
        { title: "ContextMenu", note: "Radix ContextMenu.Root özelliklerini alır. ContextMenuGroup, ContextMenuRadioGroup ve ContextMenuSub doğrudan Radix bileşenleridir.", rows: [
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
          { name: "modal", type: "boolean", default: "true", description: "Dışarıyı etkileşime kapatır." },
        ] },
        { title: "ContextMenuTrigger", rows: [
          { name: "asChild", type: "boolean", default: "false", description: "Kendi elementini alan yap." },
          { name: "disabled", type: "boolean", default: "false", description: "Menüyü kapatır, tarayıcı menüsü açılır." },
        ] },
        { title: "ContextMenuContent", rows: [{ name: "className", type: "string", description: "Ek sınıflar (varsayılan min-w-48)." }] },
        { title: "ContextMenuItem", rows: [
          { name: "variant", type: '"default" | "danger"', default: '"default"', description: "Tehlikeli işlemler için danger." },
          { name: "inset", type: "boolean", description: "Soldan ek boşluk bırakır." },
          { name: "disabled", type: "boolean", description: "Öğeyi devre dışı bırakır." },
          { name: "onSelect", type: "(event: Event) => void", description: "Seçilince çağrılır." },
        ] },
        { title: "ContextMenuCheckboxItem", rows: [
          { name: "checked", type: "boolean | \"indeterminate\"", description: "İşaret durumu." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", description: "İşaret değişince çağrılır." },
        ] },
        { title: "ContextMenuRadioGroup, ContextMenuRadioItem", rows: [
          { name: "value", type: "string", description: "Grup üzerinde seçili değer; öğede kendi değeri." },
          { name: "onValueChange", type: "(value: string) => void", description: "Grup üzerinde seçim değişince çağrılır." },
        ] },
        { title: "ContextMenuLabel", rows: [{ name: "inset", type: "boolean", description: "Soldan ek boşluk bırakır." }] },
        { title: "ContextMenuSeparator, ContextMenuShortcut, ContextMenuSubTrigger, ContextMenuSubContent", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
      ]}
    />
  )
}

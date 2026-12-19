import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/dropdown-menu.tsx?raw"
import Default from "@/site/demos/dropdown-menu/default"
import defaultSrc from "@/site/demos/dropdown-menu/default.tsx?raw"
import CheckboxRadio from "@/site/demos/dropdown-menu/checkbox-radio"
import checkboxRadioSrc from "@/site/demos/dropdown-menu/checkbox-radio.tsx?raw"
import Submenu from "@/site/demos/dropdown-menu/submenu"
import submenuSrc from "@/site/demos/dropdown-menu/submenu.tsx?raw"

const usage = `import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button>Menü</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Hesap</DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => {}}>Profil</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">Çıkış yap</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

export default function DropdownMenuPage() {
  return (
    <ComponentDoc
      slug="dropdown-menu"
      storyId="katmanlar-dropdownmenu--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-dropdown-menu", "clsx", "tailwind-merge"]}
      requires={["_overlay-motion.tsx"]}
      source={source}
      fileName="dropdown-menu.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Onay kutusu ve radyo" description="Durumu kendin tut. Seçili öğe sol tarafta işaretlenir." code={checkboxRadioSrc}><CheckboxRadio /></ComponentPreview>
          <ComponentPreview title="Alt menü ve tehlikeli öğe" description="variant=&quot;danger&quot; geri alınamaz işlemleri kırmızıya boyar." code={submenuSrc}><Submenu /></ComponentPreview>
        </>
      }
      a11y={[
        "Tetikleyici Enter, Space veya ok aşağı ile açar. Odak ilk öğeye geçer.",
        "Ok tuşları öğeler arasında gezer, Home ve End uçlara atlar. Harf yazmak eşleşen öğeye gider.",
        "Ok sağ alt menüyü açar, ok sol veya Esc kapatır.",
        "Esc menüyü kapatır ve odak tetikleyiciye geri döner.",
        "Menü role=\"menu\" kullanır. Onay kutusu ve radyo öğeleri aria-checked taşır.",
        "Devre dışı öğeler gezilebilir kalır ama seçilemez.",
      ]}
      api={[
        { title: "DropdownMenu", note: "Radix DropdownMenu.Root özelliklerini alır. DropdownMenuGroup, DropdownMenuRadioGroup ve DropdownMenuSub doğrudan Radix bileşenleridir.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
          { name: "modal", type: "boolean", default: "true", description: "Dışarıyı etkileşime kapatır." },
        ] },
        { title: "DropdownMenuContent", rows: [
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Tetikleyiciye göre hizalama." },
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Açılma yönü." },
          { name: "sideOffset", type: "number", default: "8", description: "Tetikleyiciye uzaklık (px)." },
          { name: "className", type: "string", description: "Ek sınıflar (varsayılan min-w-48)." },
        ] },
        { title: "DropdownMenuItem", rows: [
          { name: "variant", type: '"default" | "danger"', default: '"default"', description: "Tehlikeli işlemler için danger." },
          { name: "inset", type: "boolean", description: "Soldan ek boşluk bırakır; işaretli öğelerle hizalamak için." },
          { name: "disabled", type: "boolean", description: "Öğeyi devre dışı bırakır." },
          { name: "onSelect", type: "(event: Event) => void", description: "Seçilince çağrılır. preventDefault menüyü açık tutar." },
        ] },
        { title: "DropdownMenuCheckboxItem", rows: [
          { name: "checked", type: "boolean | \"indeterminate\"", description: "İşaret durumu." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", description: "İşaret değişince çağrılır." },
        ] },
        { title: "DropdownMenuRadioGroup, DropdownMenuRadioItem", rows: [
          { name: "value", type: "string", description: "Grup üzerinde seçili değer; öğede kendi değeri." },
          { name: "onValueChange", type: "(value: string) => void", description: "Grup üzerinde seçim değişince çağrılır." },
        ] },
        { title: "DropdownMenuLabel", rows: [{ name: "inset", type: "boolean", description: "Soldan ek boşluk bırakır." }] },
        { title: "DropdownMenuSeparator, DropdownMenuShortcut", note: "Shortcut bir kbd elementidir.", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
        { title: "DropdownMenuSubTrigger, DropdownMenuSubContent", note: "Sağ ok simgesini SubTrigger kendisi ekler.", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
      ]}
    />
  )
}

import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/dialog.tsx?raw"
import Default from "@/site/demos/dialog/default"
import defaultSrc from "@/site/demos/dialog/default.tsx?raw"
import Form from "@/site/demos/dialog/form"
import formSrc from "@/site/demos/dialog/form.tsx?raw"

const usage = `import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Aç</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Başlık</DialogTitle>
          <DialogDescription>Açıklama</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Kapat</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`

export default function DialogPage() {
  return (
    <ComponentDoc
      slug="dialog"
      storyId="katmanlar-dialog--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-dialog", "clsx", "tailwind-merge"]}
      requires={["button.tsx"]}
      source={source}
      fileName="dialog.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Form ile" description="Kontrollü open durumu ile gönderimden sonra kapat." code={formSrc}><Form /></ComponentPreview>
      }
      a11y={[
        "Radix odağı pencerenin içinde tutar ve kapanınca tetikleyiciye geri verir.",
        "Esc kapatır. Arka plana tıklamak da kapatır.",
        "DialogTitle ve DialogDescription ekran okuyucuya aria-labelledby ve aria-describedby ile bağlanır. Başlığı görünür istemiyorsan sr-only ver, ama kaldırma.",
        "Animasyonlar prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "Dialog", note: "Radix Dialog.Root özelliklerini alır.", rows: [
          { name: "open", type: "boolean", description: "Kontrollü açık durumu." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Kontrolsüz başlangıç durumu." },
          { name: "onOpenChange", type: "(open: boolean) => void", description: "Açılıp kapanınca çağrılır." },
          { name: "modal", type: "boolean", default: "true", description: "Dışarıyı etkileşime kapatır." },
        ] },
        { title: "DialogContent", note: "Overlay, animasyon ve kapat düğmesini kendisi getirir.", rows: [
          { name: "className", type: "string", description: "Genişlik gibi ayarlar için (varsayılan max-w-md)." },
          { name: "onEscapeKeyDown", type: "(event: KeyboardEvent) => void", description: "Kapanmayı engellemek için preventDefault çağır." },
        ] },
        { title: "DialogTrigger, DialogClose", rows: [{ name: "asChild", type: "boolean", default: "false", description: "Kendi elementini tetikleyici yap." }] },
        { title: "DialogHeader, DialogFooter, DialogTitle, DialogDescription", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
      ]}
    />
  )
}

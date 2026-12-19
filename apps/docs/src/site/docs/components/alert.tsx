import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/alert.tsx?raw"
import Soft from "@/site/demos/alert/soft"
import softSrc from "@/site/demos/alert/soft.tsx?raw"
import Bordered from "@/site/demos/alert/bordered"
import borderedSrc from "@/site/demos/alert/bordered.tsx?raw"
import Closable from "@/site/demos/alert/closable"
import closableSrc from "@/site/demos/alert/closable.tsx?raw"

const usage = `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function Example() {
  return (
    <Alert variant="success">
      <AlertTitle>Kaydedildi</AlertTitle>
      <AlertDescription>Değişikliklerin güvende.</AlertDescription>
    </Alert>
  )
}`

export default function AlertPage() {
  return (
    <ComponentDoc
      slug="alert"
      storyId="geri-bildirim-alert--docs"
      badges={["cva"]}
      hero={<ComponentPreview code={softSrc}><Soft /></ComponentPreview>}
      dependencies={["class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="alert.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Bordered" description="Dolgu yerine yüzey rengi ve ince kenarlık. Rengi yalnızca ikon taşır." code={borderedSrc}><Bordered /></ComponentPreview>
          <ComponentPreview title="Kapatılabilir" description="onClose verirsen sağ üstte kapat düğmesi çıkar." code={closableSrc}><Closable /></ComponentPreview>
        </>
      }
      a11y={[
        "role=alert kullanır; sayfaya sonradan eklenen uyarı ekran okuyucuya hemen duyurulur. Kalıcı bilgi kutuları için bu fazla sert olabilir.",
        "Anlam renk ve ikonla birlikte başlıkta da yazılı olsun.",
        "Kapat düğmesi aria-label=\"Kapat\" taşır ve odak halkası gösterir.",
      ]}
      api={[
        { title: "Alert", note: "Tüm div özellikleri geçerlidir.", rows: [
          { name: "variant", type: '"primary" | "success" | "warning" | "danger" | "neutral"', default: '"primary"', description: "Anlam rengi ve ikon." },
          { name: "appearance", type: '"soft" | "bordered"', default: '"soft"', description: "Dolgulu veya kenarlıklı." },
          { name: "onClose", type: "() => void", description: "Verilirse kapat düğmesi görünür." },
        ] },
        { title: "AlertTitle", note: "h5 özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "AlertDescription", note: "div özellikleri geçerlidir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
      ]}
    />
  )
}

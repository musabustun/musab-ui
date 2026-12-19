import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/toast.tsx?raw"
import Default from "@/site/demos/toast/default"
import defaultSrc from "@/site/demos/toast/default.tsx?raw"
import Action from "@/site/demos/toast/action"
import actionSrc from "@/site/demos/toast/action.tsx?raw"

const usage = `// 1. Mount <Toaster /> once, near the app root.
import { Toaster } from "@/components/ui/toast"

export function App() {
  return (
    <>
      <Routes />
      <Toaster />
    </>
  )
}

// 2. Call toast() from anywhere. No hook or context needed.
import { toast } from "@/components/ui/toast"

toast({ variant: "success", title: "Kaydedildi", description: "Değişikliklerin güvende." })`

export default function ToastPage() {
  return (
    <ComponentDoc
      slug="toast"
      storyId="katmanlar-toast--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-toast", "clsx", "tailwind-merge"]}
      requires={["_overlay-motion.tsx"]}
      source={source}
      fileName="toast.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Eylem ve süre" description="Toaster bu sayfada bir kez bağlı. Kendi uygulamanda da tek bir Toaster yeter." code={actionSrc}><Action /></ComponentPreview>
      }
      a11y={[
        "Radix Toast, bildirimleri aria-live bölgesinde duyurur. Başlık ve açıklama okunur.",
        "F8 tuşu bildirim alanına odaklanır. Esc seçili bildirimi kapatır.",
        "Fareyle üzerine gelince veya odaklanınca süre durur, okumak için zaman kalır.",
        "Eylem düğmesinin etiketi altText olarak da kullanılır. Etiketi kısa ve net yaz.",
        "Önemli bilgiyi yalnızca toast ile verme. Kaybolan bir mesaj kaçırılabilir.",
        "Kaydırarak kapatma sağa doğrudur. Animasyonlar prefers-reduced-motion ile kapanır.",
      ]}
      api={[
        { title: "toast(options)", note: "Bir bildirim ekler ve id döner. En fazla 3 bildirim görünür; fazlası en eskiyi atar.", rows: [
          { name: "title", type: "ReactNode", description: "Zorunlu başlık." },
          { name: "description", type: "ReactNode", description: "İsteğe bağlı ek metin." },
          { name: "variant", type: '"default" | "success" | "warning" | "danger"', default: '"default"', description: "Simge ve renk." },
          { name: "action", type: "{ label: string; onClick: () => void }", description: "Tek bir eylem düğmesi." },
          { name: "duration", type: "number", default: "5000", description: "Kapanmadan önceki süre (ms)." },
        ] },
        { title: "dismissToast(id)", note: "toast() ile dönen id'ye göre bildirimi kapatır.", rows: [
          { name: "id", type: "string", description: "toast() fonksiyonunun döndürdüğü id." },
        ] },
        { title: "Toaster", note: "Uygulamada bir kez bağlanır. Özellik almaz; sağ altta görünür.", rows: [] },
      ]}
    />
  )
}

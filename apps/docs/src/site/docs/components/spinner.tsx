import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/spinner.tsx?raw"
import Sizes from "@/site/demos/spinner/sizes"
import sizesSrc from "@/site/demos/spinner/sizes.tsx?raw"
import Colors from "@/site/demos/spinner/colors"
import colorsSrc from "@/site/demos/spinner/colors.tsx?raw"

const usage = `import { Spinner } from "@/components/ui/spinner"

export function Example() {
  return <Spinner color="primary" label="Yükleniyor" />
}`

export default function SpinnerPage() {
  return (
    <ComponentDoc
      slug="spinner"
      storyId="geri-bildirim-spinner--docs"
      badges={["cva"]}
      hero={<ComponentPreview code={sizesSrc}><Sizes /></ComponentPreview>}
      dependencies={["class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="spinner.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Renk" description="current çevresindeki metin rengini alır; düğme içinde ve soluk satırlarda işe yarar." code={colorsSrc}><Colors /></ComponentPreview>
      }
      a11y={[
        "role=status ve gizli bir sr-only etiket taşır. label prop'unu bağlama göre değiştir.",
        "Dönüş prefers-reduced-motion açıkken durur; etiket yine okunur.",
        "Süre belliyse Spinner yerine Progress göster.",
      ]}
      api={[
        { title: "Spinner", note: "Tüm span özellikleri geçerlidir (color hariç).", rows: [
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "16, 24 veya 32 piksel." },
          { name: "color", type: '"current" | "primary"', default: '"current"', description: "Çizgi rengi." },
          { name: "label", type: "string", default: '"Yükleniyor"', description: "Ekran okuyucu metni." },
        ] },
      ]}
    />
  )
}

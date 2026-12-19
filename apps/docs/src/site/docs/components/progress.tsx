import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/progress.tsx?raw"
import Colors from "@/site/demos/progress/colors"
import colorsSrc from "@/site/demos/progress/colors.tsx?raw"
import Sizes from "@/site/demos/progress/sizes"
import sizesSrc from "@/site/demos/progress/sizes.tsx?raw"
import Indeterminate from "@/site/demos/progress/indeterminate"
import indeterminateSrc from "@/site/demos/progress/indeterminate.tsx?raw"
import Animated from "@/site/demos/progress/animated"
import animatedSrc from "@/site/demos/progress/animated.tsx?raw"
import Circular from "@/site/demos/progress/circular"
import circularSrc from "@/site/demos/progress/circular.tsx?raw"

const usage = `import { CircularProgress, Progress } from "@/components/ui/progress"

export function Example() {
  return (
    <>
      <Progress value={64} label="Yükleme" showValue />
      <CircularProgress value={64} showValue />
    </>
  )
}`

export default function ProgressPage() {
  return (
    <ComponentDoc
      slug="progress"
      storyId="geri-bildirim-progress--docs"
      badges={["Radix", "cva"]}
      hero={<ComponentPreview code={colorsSrc}><Colors /></ComponentPreview>}
      dependencies={["@radix-ui/react-progress", "class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="progress.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Boyutlar" description="sm 4px, md 8px, lg 12px." code={sizesSrc}><Sizes /></ComponentPreview>
          <ComponentPreview title="Belirsiz" description="value=null verirsen süre bilinmiyor demektir; çubuk nabız gibi atar." code={indeterminateSrc}><Indeterminate /></ComponentPreview>
          <ComponentPreview title="Canlı değer" description="Genişlik 200ms ease-out ile yumuşakça geçiş yapar." code={animatedSrc}><Animated /></ComponentPreview>
          <ComponentPreview title="CircularProgress" description="Üç boyut, dört renk. value verilmezse döner." code={circularSrc}><Circular /></ComponentPreview>
        </>
      }
      a11y={[
        "Progress, role=progressbar ile aria-valuenow'u Radix üzerinden alır. Görünür etiket yoksa aria-label ver.",
        "CircularProgress aynı rolü kendisi üretir; label prop'u aria-label olur.",
        "Belirsiz durumda aria-valuenow yazılmaz, böylece okuyucu yanlış bir yüzde duyurmaz.",
        "Dönen halka prefers-reduced-motion açıkken durur.",
      ]}
      api={[
        { title: "Progress", note: "Radix Progress.Root özellikleri geçerlidir. value 0-100 arasına sıkıştırılır.", rows: [
          { name: "value", type: "number | null", description: "Yüzde. null belirsiz durumdur." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Çubuk kalınlığı." },
          { name: "color", type: '"primary" | "success" | "warning" | "danger"', default: '"primary"', description: "Doluluk rengi." },
          { name: "label", type: "ReactNode", description: "Çubuğun üstünde sol etiket." },
          { name: "showValue", type: "boolean", default: "false", description: "Sağda yüzdeyi gösterir." },
        ] },
        { title: "CircularProgress", note: "Tüm div özellikleri geçerlidir (children hariç).", rows: [
          { name: "value", type: "number | null", default: "null", description: "Yüzde. null ise halka döner." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "32, 48 veya 64 piksel." },
          { name: "color", type: '"primary" | "success" | "warning" | "danger"', default: '"primary"', description: "Halka rengi." },
          { name: "showValue", type: "boolean", default: "false", description: "Ortada yüzdeyi gösterir." },
          { name: "label", type: "string", default: '"İlerleme"', description: "aria-label değeri." },
        ] },
      ]}
    />
  )
}

import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/badge.tsx?raw"
import Variants from "@/site/demos/badge/variants"
import variantsSrc from "@/site/demos/badge/variants.tsx?raw"
import Solid from "@/site/demos/badge/solid"
import solidSrc from "@/site/demos/badge/solid.tsx?raw"
import WithDot from "@/site/demos/badge/with-dot"
import withDotSrc from "@/site/demos/badge/with-dot.tsx?raw"

const usage = `import { Badge } from "@/components/ui/badge"

export function Example() {
  return <Badge variant="success" appearance="soft">Yayında</Badge>
}`

export default function BadgePage() {
  return (
    <ComponentDoc
      slug="badge"
      storyId="gösterim-badge--docs"
      badges={["cva"]}
      hero={<ComponentPreview code={variantsSrc}><Variants /></ComponentPreview>}
      dependencies={["class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="badge.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Solid" description="Daha yüksek vurgu gerektiğinde appearance=solid." code={solidSrc}><Solid /></ComponentPreview>
          <ComponentPreview title="Nokta ile" description="Durumu renge ek olarak bir noktayla da belirt." code={withDotSrc}><WithDot /></ComponentPreview>
        </>
      }
      a11y={[
        "Anlamı yalnızca renkle taşıma. Metin her zaman durumu söylesin.",
        "Soft ve solid varyantlar WCAG AA kontrastını karşılar.",
        "Badge etkileşimli değildir; tıklanabilir bir etikete ihtiyacın varsa Button kullan.",
      ]}
      api={[
        {
          title: "Badge",
          note: "Tüm yerel span özellikleri geçerlidir.",
          rows: [
            { name: "variant", type: '"primary" | "success" | "warning" | "danger" | "neutral"', default: '"neutral"', description: "Anlam rengi." },
            { name: "appearance", type: '"soft" | "solid"', default: '"soft"', description: "Dolgu yoğunluğu." },
          ],
        },
      ]}
    />
  )
}

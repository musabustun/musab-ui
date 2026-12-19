import { ComponentDoc } from "../kit"
import { ComponentPreview } from "../kit"
import source from "@/components/ui/button.tsx?raw"
import Default from "@/site/demos/button/default"
import defaultSrc from "@/site/demos/button/default.tsx?raw"
import Variants from "@/site/demos/button/variants"
import variantsSrc from "@/site/demos/button/variants.tsx?raw"
import Sizes from "@/site/demos/button/sizes"
import sizesSrc from "@/site/demos/button/sizes.tsx?raw"
import States from "@/site/demos/button/states"
import statesSrc from "@/site/demos/button/states.tsx?raw"
import Icon from "@/site/demos/button/icon"
import iconSrc from "@/site/demos/button/icon.tsx?raw"
import AsChild from "@/site/demos/button/as-child"
import asChildSrc from "@/site/demos/button/as-child.tsx?raw"

const usage = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button variant="soft" size="lg">Devam et</Button>
}`

export default function ButtonPage() {
  return (
    <ComponentDoc
      slug="button"
      storyId="formlar-button--docs"
      badges={["Radix Slot", "cva"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-slot", "class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="button.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Varyantlar" description="Altı varyant. Birincil eylem için solid, ikincil için soft ya da outline kullan." code={variantsSrc}><Variants /></ComponentPreview>
          <ComponentPreview title="Boyutlar" description="32, 40 ve 48 piksel yükseklik." code={sizesSrc}><Sizes /></ComponentPreview>
          <ComponentPreview title="Durumlar" description="loading düğmeyi kilitler ve aria-busy ekler." code={statesSrc}><States /></ComponentPreview>
          <ComponentPreview title="İkonlu" description="İkon ve metin arasındaki boşluk otomatik. Yalnızca ikon için size=icon ve aria-label kullan." code={iconSrc}><Icon /></ComponentPreview>
          <ComponentPreview title="asChild" description="Düğme stilini bir bağlantıya ya da router Link'ine uygula." code={asChildSrc}><AsChild /></ComponentPreview>
        </>
      }
      a11y={[
        "Yerel button elementi kullanılır; Enter ve Space ile çalışır.",
        "Klavye ile odaklanınca yumuşak mavi odak halkası görünür.",
        "loading durumunda aria-busy eklenir ve düğme etkileşime kapanır.",
        "Yalnızca ikon içeren düğmelere mutlaka aria-label ver.",
      ]}
      api={[
        {
          title: "Button",
          note: "Tüm yerel button özellikleri de geçerlidir.",
          rows: [
            { name: "variant", type: '"solid" | "soft" | "outline" | "ghost" | "danger" | "danger-soft"', default: '"solid"', description: "Görsel stil." },
            { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', description: "Yükseklik ve iç boşluk. icon kare düğme üretir." },
            { name: "loading", type: "boolean", default: "false", description: "Spinner gösterir, düğmeyi devre dışı bırakır." },
            { name: "asChild", type: "boolean", default: "false", description: "Stili kendi çocuk elementine uygular (Radix Slot)." },
          ],
        },
      ]}
    />
  )
}

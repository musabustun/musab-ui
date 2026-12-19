import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/skeleton.tsx?raw"
import Card from "@/site/demos/skeleton/card"
import cardSrc from "@/site/demos/skeleton/card.tsx?raw"
import Profile from "@/site/demos/skeleton/profile"
import profileSrc from "@/site/demos/skeleton/profile.tsx?raw"

const usage = `import { Skeleton } from "@/components/ui/skeleton"

export function Example() {
  return <Skeleton className="h-4 w-48" />
}`

export default function SkeletonPage() {
  return (
    <ComponentDoc
      slug="skeleton"
      storyId="geri-bildirim-skeleton--docs"
      hero={<ComponentPreview code={cardSrc}><Card /></ComponentPreview>}
      dependencies={["clsx", "tailwind-merge"]}
      source={source}
      fileName="skeleton.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Profil" description="Yuvarlak avatar ve iki satır metin. Boyutu gerçek içeriğe eşitle ki sayfa zıplamasın." code={profileSrc}><Profile /></ComponentPreview>
      }
      a11y={[
        "Skeleton aria-hidden'dır. Yükleme durumunu kapsayıcıda aria-busy=\"true\" ile bildir.",
        "Animasyon prefers-reduced-motion açıkken durur.",
        "Uzun beklemelerde Spinner veya Progress ile birlikte düşün; yalnız iskelet ilerleme hissi vermez.",
      ]}
      api={[
        { title: "Skeleton", note: "Tüm div özellikleri geçerlidir. Boyut ve şekil className ile verilir.", rows: [
          { name: "className", type: "string", description: "Yükseklik, genişlik ve radius (ör. h-4 w-48 rounded-full)." },
        ] },
      ]}
    />
  )
}

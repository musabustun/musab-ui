import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/card.tsx?raw"
import Default from "@/site/demos/card/default"
import defaultSrc from "@/site/demos/card/default.tsx?raw"
import Stats from "@/site/demos/card/stats"
import statsSrc from "@/site/demos/card/stats.tsx?raw"

const usage = `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Başlık</CardTitle>
        <CardDescription>Açıklama</CardDescription>
      </CardHeader>
      <CardContent>İçerik</CardContent>
      <CardFooter>Alt alan</CardFooter>
    </Card>
  )
}`

export default function CardPage() {
  return (
    <ComponentDoc
      slug="card"
      storyId="gösterim-card--docs"
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["clsx", "tailwind-merge"]}
      source={source}
      fileName="card.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="İstatistik kartları" description="Kartlar ızgarada yan yana dizilir. Sayılar için tabular-nums kullan." code={statsSrc}><Stats /></ComponentPreview>
      }
      a11y={[
        "Card yalnızca bir yüzeydir; anlamsal rol eklemez.",
        "Kartın tamamı tıklanabilirse içinde tek bir bağlantı ya da düğme kullan ve onu kartı kaplayacak şekilde genişlet.",
        "CardTitle bir h3 olarak render edilir. Sayfandaki başlık hiyerarşisine uymuyorsa CardHeader içine kendi başlık elementini koy.",
      ]}
      api={[
        { title: "Card", note: "Tüm alt parçalar yerel div/başlık/paragraf özelliklerini alır.", rows: [{ name: "className", type: "string", description: "Ek sınıflar; tailwind-merge ile birleşir." }] },
        { title: "CardHeader, CardTitle, CardDescription, CardContent, CardFooter", rows: [{ name: "className", type: "string", description: "Her parça kendi boşluğunu taşır; gerekirse sınıfla değiştir." }] },
      ]}
    />
  )
}

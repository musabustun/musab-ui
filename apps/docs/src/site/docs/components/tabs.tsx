import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/tabs.tsx?raw"
import Default from "@/site/demos/tabs/default"
import defaultSrc from "@/site/demos/tabs/default.tsx?raw"
import InCard from "@/site/demos/tabs/in-card"
import inCardSrc from "@/site/demos/tabs/in-card.tsx?raw"

const usage = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Example() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Hesap</TabsTrigger>
        <TabsTrigger value="security">Güvenlik</TabsTrigger>
      </TabsList>
      <TabsContent value="account">…</TabsContent>
      <TabsContent value="security">…</TabsContent>
    </Tabs>
  )
}`

export default function TabsPage() {
  return (
    <ComponentDoc
      slug="tabs"
      storyId="gezinme-tabs--docs"
      badges={["Radix"]}
      hero={<ComponentPreview code={defaultSrc}><Default /></ComponentPreview>}
      dependencies={["@radix-ui/react-tabs", "clsx", "tailwind-merge"]}
      source={source}
      fileName="tabs.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Kart içinde" description="Ayarlar gibi gruplanmış içerik için." code={inCardSrc}><InCard /></ComponentPreview>
      }
      a11y={[
        "Radix, role=tablist, tab ve tabpanel ile aria-selected değerlerini yönetir.",
        "Sol/sağ ok tuşları sekmeler arasında gezinir; Home ve End ilk/son sekmeye gider.",
        "Aktif sekme yüzeyle ve gölgeyle ayrılır, yalnızca renkle değil.",
      ]}
      api={[
        {
          title: "Tabs",
          note: "Radix Tabs.Root özelliklerini alır.",
          rows: [
            { name: "defaultValue", type: "string", description: "Kontrolsüz başlangıç sekmesi." },
            { name: "value", type: "string", description: "Kontrollü aktif sekme." },
            { name: "onValueChange", type: "(value: string) => void", description: "Sekme değişince çağrılır." },
            { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Ok tuşu yönünü belirler." },
          ],
        },
        { title: "TabsTrigger", rows: [{ name: "value", type: "string", required: true, description: "İlgili TabsContent ile eşleşen anahtar." }, { name: "disabled", type: "boolean", default: "false", description: "Sekmeyi devre dışı bırakır." }] },
        { title: "TabsContent", rows: [{ name: "value", type: "string", required: true, description: "Gösterileceği sekmenin anahtarı." }] },
        { title: "TabsList", rows: [{ name: "className", type: "string", description: "Ek sınıflar." }] },
      ]}
    />
  )
}

import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/kbd.tsx?raw"
import Shortcuts from "@/site/demos/kbd/shortcuts"
import shortcutsSrc from "@/site/demos/kbd/shortcuts.tsx?raw"

const usage = `import { Kbd } from "@/components/ui/kbd"

export function Example() {
  return <p>Komut menüsü için <Kbd>⌘</Kbd> <Kbd>K</Kbd></p>
}`

export default function KbdPage() {
  return (
    <ComponentDoc
      slug="kbd"
      storyId="gösterim-kbd--docs"
      hero={<ComponentPreview code={shortcutsSrc}><Shortcuts /></ComponentPreview>}
      dependencies={["clsx", "tailwind-merge"]}
      source={source}
      fileName="kbd.tsx"
      usage={usage}
      examples={
        <ComponentPreview title="Tuş kombinasyonu" description="Her tuş ayrı bir Kbd. Aralarına boşluk veya artı koy." code={shortcutsSrc}><Shortcuts /></ComponentPreview>
      }
      a11y={[
        "Yerel kbd öğesini kullanır; ekran okuyucular klavye girdisi olduğunu bilir.",
        "Sembolleri (⌘, ⇧) yalnız başına bırakma; yakında metinle de belirt.",
        "Platforma göre Ctrl veya ⌘ göster.",
      ]}
      api={[
        { title: "Kbd", note: "Tüm kbd özellikleri geçerlidir. Ek prop yoktur.", rows: [
          { name: "className", type: "string", description: "Ek sınıflar." },
        ] },
      ]}
    />
  )
}

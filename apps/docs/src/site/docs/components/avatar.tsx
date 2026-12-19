import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/avatar.tsx?raw"
import Sizes from "@/site/demos/avatar/sizes"
import sizesSrc from "@/site/demos/avatar/sizes.tsx?raw"
import ImageDemo from "@/site/demos/avatar/image"
import imageSrc from "@/site/demos/avatar/image.tsx?raw"
import Group from "@/site/demos/avatar/group"
import groupSrc from "@/site/demos/avatar/group.tsx?raw"

const usage = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="/me.jpg" alt="Musab Üstün" />
      <AvatarFallback>MÜ</AvatarFallback>
    </Avatar>
  )
}`

export default function AvatarPage() {
  return (
    <ComponentDoc
      slug="avatar"
      storyId="gösterim-avatar--docs"
      badges={["Radix", "cva"]}
      hero={<ComponentPreview code={sizesSrc}><Sizes /></ComponentPreview>}
      dependencies={["@radix-ui/react-avatar", "class-variance-authority", "clsx", "tailwind-merge"]}
      source={source}
      fileName="avatar.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Görsel ve yedek" description="Görsel yüklenemezse AvatarFallback devreye girer. Üçüncü örnekte ring açık." code={imageSrc}><ImageDemo /></ComponentPreview>
          <ComponentPreview title="Grup" description="AvatarGroup üst üste bindirir. max aşılırsa +N rozeti eklenir." code={groupSrc}><Group /></ComponentPreview>
        </>
      }
      a11y={[
        "AvatarImage her zaman anlamlı bir alt metin almalı; süs amaçlıysa alt=\"\" ver.",
        "Yedek harfler görsel olarak kısalır; kişinin adını yakınında metin olarak da göster.",
        "Avatar etkileşimli değildir. Tıklanabilir yapmak için bir Button ile sar.",
      ]}
      api={[
        {
          title: "Avatar",
          note: "Radix Avatar.Root özelliklerinin tamamı geçerlidir.",
          rows: [
            { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "32, 40 veya 48 piksel." },
            { name: "ring", type: "boolean", default: "false", description: "Arka plan renginde 2px halka. Üst üste binen avatarlar için." },
          ],
        },
        { title: "AvatarImage", note: "Radix Avatar.Image özellikleri (src, alt, onLoadingStatusChange).", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        { title: "AvatarFallback", note: "Görsel yokken gösterilir. Radix delayMs ile gecikme verilebilir.", rows: [{ name: "className", type: "string", description: "Ek Tailwind sınıfları." }] },
        {
          title: "AvatarGroup",
          rows: [
            { name: "max", type: "number", description: "Görünecek en fazla avatar. Kalanlar +N olarak toplanır." },
            { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "+N rozetinin boyutu. Çocuk avatarların boyutuyla eşleştir." },
          ],
        },
      ]}
    />
  )
}

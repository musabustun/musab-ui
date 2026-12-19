import { ComponentDoc, ComponentPreview } from "../kit"
import source from "@/components/ui/field.tsx?raw"
import DefaultDemo from "@/site/demos/field/default"
import defaultSrc from "@/site/demos/field/default.tsx?raw"
import ErrorDemo from "@/site/demos/field/error"
import errorSrc from "@/site/demos/field/error.tsx?raw"
import FormDemo from "@/site/demos/field/form"
import formSrc from "@/site/demos/field/form.tsx?raw"

const usage = `import { Field, FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <Field>
      <Label htmlFor="email">E-posta</Label>
      <Input id="email" aria-describedby="email-hint" />
      <FieldDescription id="email-hint">Bildirimler bu adrese gelir.</FieldDescription>
    </Field>
  )
}`

export default function FieldPage() {
  return (
    <ComponentDoc
      slug="field"
      storyId="formlar-field--docs"
      badges={["Bağımlılıksız"]}
      hero={<ComponentPreview code={defaultSrc}><DefaultDemo /></ComponentPreview>}
      dependencies={["clsx","tailwind-merge"]}
      source={source}
      fileName="field.tsx"
      usage={usage}
      examples={
        <>
          <ComponentPreview title="Hata durumu" description="FieldError role=alert taşır; ekran okuyucu hemen duyurur. Girdiye aria-invalid ekle." code={errorSrc}><ErrorDemo /></ComponentPreview>
          <ComponentPreview title="Form" description="Birkaç alanı alt alta diz." code={formSrc}><FormDemo /></ComponentPreview>
        </>
      }
      a11y={[
        "Field yalnızca düzen sağlar; ilişkiyi sen kurarsın: Label htmlFor, girdi id.",
        "Açıklama ve hatayı aria-describedby ile girdiye bağla.",
        "FieldError role=alert olduğu için görünür olunca duyurulur.",
        "Hatalı girdide aria-invalid=true kullan."
      ]}
      api={[
        {
          title: "Field",
          note: "Dikey flex sarmalayıcı (gap-2). Tüm div özellikleri geçerlidir.",
          rows: [],
        },
        {
          title: "FieldDescription",
          note: "Soluk yardım metni (p).",
          rows: [],
        },
        {
          title: "FieldError",
          note: "Danger renkli hata metni (p, role=alert).",
          rows: [],
        },
      ]}
    />
  )
}

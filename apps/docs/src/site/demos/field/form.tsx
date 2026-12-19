import { Button } from "@/components/ui/button"
import { Field, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function FieldForm() {
  return (
    <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field>
        <Label htmlFor="f-name">Ad soyad</Label>
        <Input id="f-name" placeholder="Musab Üstün" />
      </Field>
      <Field>
        <Label htmlFor="f-bio">Hakkında</Label>
        <Textarea id="f-bio" placeholder="Kendinden kısaca bahset" aria-describedby="f-bio-hint" />
        <FieldDescription id="f-bio-hint">En fazla 160 karakter.</FieldDescription>
      </Field>
      <Button type="submit" className="self-start">Kaydet</Button>
    </form>
  )
}

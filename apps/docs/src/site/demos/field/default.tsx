import { Field, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function FieldDefault() {
  return (
    <Field className="w-72">
      <Label htmlFor="email">E-posta</Label>
      <Input id="email" type="email" placeholder="ad@ornek.com" aria-describedby="email-hint" />
      <FieldDescription id="email-hint">Bildirimler bu adrese gelir.</FieldDescription>
    </Field>
  )
}

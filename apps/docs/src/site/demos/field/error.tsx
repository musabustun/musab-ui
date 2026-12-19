import { Field, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function FieldErrorDemo() {
  return (
    <Field className="w-72">
      <Label htmlFor="username">Kullanıcı adı</Label>
      <Input id="username" defaultValue="ab" aria-invalid="true" aria-describedby="username-error" />
      <FieldError id="username-error">En az 3 karakter olmalı.</FieldError>
    </Field>
  )
}

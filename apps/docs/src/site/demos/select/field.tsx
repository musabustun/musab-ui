import { Field, FieldDescription } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SelectField() {
  return (
    <Field className="w-64">
      <Label htmlFor="plan">Plan</Label>
      <Select defaultValue="pro">
        <SelectTrigger id="plan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Ücretsiz</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="team">Takım</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>İstediğin zaman değiştirebilirsin.</FieldDescription>
    </Field>
  )
}

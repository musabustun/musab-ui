import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupStates() {
  return (
    <div className="flex flex-col gap-6">
      <RadioGroup defaultValue="a" aria-label="Tek seçenek kapalı">
        <div className="flex items-center gap-3">
          <RadioGroupItem value="a" id="st-a" />
          <Label htmlFor="st-a">Seçili</Label>
        </div>
        <div className="flex items-center gap-3">
          <RadioGroupItem value="b" id="st-b" disabled />
          <Label htmlFor="st-b">Devre dışı seçenek</Label>
        </div>
      </RadioGroup>
      <RadioGroup defaultValue="x" disabled aria-label="Tüm grup kapalı">
        <div className="flex items-center gap-3">
          <RadioGroupItem value="x" id="st-x" />
          <Label htmlFor="st-x">Tüm grup devre dışı</Label>
        </div>
      </RadioGroup>
    </div>
  )
}

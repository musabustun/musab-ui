import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const OPTIONS = [
  { value: "light", label: "Açık" },
  { value: "dark", label: "Koyu" },
  { value: "system", label: "Sistem" },
]

export default function RadioGroupDefault() {
  return (
    <RadioGroup defaultValue="system" aria-label="Tema">
      {OPTIONS.map((o) => (
        <div key={o.value} className="flex items-center gap-3">
          <RadioGroupItem value={o.value} id={`theme-${o.value}`} />
          <Label htmlFor={`theme-${o.value}`}>{o.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

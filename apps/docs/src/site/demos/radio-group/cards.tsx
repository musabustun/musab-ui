import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const PLANS = [
  { value: "starter", title: "Başlangıç", hint: "Kişisel projeler için." },
  { value: "pro", title: "Pro", hint: "Büyüyen ekipler için." },
]

export default function RadioGroupCards() {
  return (
    <RadioGroup defaultValue="pro" aria-label="Plan" className="w-full max-w-sm">
      {PLANS.map((p) => (
        <Label
          key={p.value}
          htmlFor={`plan-${p.value}`}
          className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-surface p-4 has-[[data-state=checked]]:border-primary"
        >
          <RadioGroupItem value={p.value} id={`plan-${p.value}`} className="mt-0.5" />
          <span className="space-y-1">
            <span className="block text-sm font-medium">{p.title}</span>
            <span className="block text-xs font-normal text-muted">{p.hint}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  )
}

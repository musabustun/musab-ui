import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupHorizontal() {
  return (
    <RadioGroup defaultValue="monthly" orientation="horizontal" className="flex gap-6" aria-label="Faturalama">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="monthly" id="bill-monthly" />
        <Label htmlFor="bill-monthly">Aylık</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="yearly" id="bill-yearly" />
        <Label htmlFor="bill-yearly">Yıllık</Label>
      </div>
    </RadioGroup>
  )
}

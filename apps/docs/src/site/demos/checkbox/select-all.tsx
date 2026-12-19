import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const OPTIONS = ["E-posta", "SMS", "Push"]

export default function CheckboxSelectAll() {
  const [selected, setSelected] = useState<string[]>(["E-posta"])
  const all = selected.length === OPTIONS.length
  const state = all ? true : selected.length > 0 ? "indeterminate" : false

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="all" checked={state} onCheckedChange={(v) => setSelected(v === true ? OPTIONS : [])} />
        <Label htmlFor="all" className="font-semibold">Tüm bildirimler</Label>
      </div>
      {OPTIONS.map((option) => (
        <div key={option} className="ml-6 flex items-center gap-2">
          <Checkbox
            id={option}
            checked={selected.includes(option)}
            onCheckedChange={(v) => setSelected((cur) => (v === true ? [...cur, option] : cur.filter((o) => o !== option)))}
          />
          <Label htmlFor={option}>{option}</Label>
        </div>
      ))}
    </div>
  )
}

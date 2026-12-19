import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

const ROWS = [
  { id: "autosave", title: "Otomatik kaydet", hint: "Değişiklikler her 30 saniyede saklanır.", on: true },
  { id: "compact", title: "Kompakt görünüm", hint: "Listelerde daha az boşluk kullan.", on: false },
]

export default function SwitchSettings() {
  return (
    <div className="w-full max-w-sm divide-y divide-border rounded-lg border border-border bg-surface">
      {ROWS.map((row) => (
        <div key={row.id} className="flex items-center justify-between gap-4 p-4">
          <div className="space-y-1">
            <Label htmlFor={row.id}>{row.title}</Label>
            <p className="text-xs text-muted">{row.hint}</p>
          </div>
          <Switch id={row.id} defaultChecked={row.on} />
        </div>
      ))}
    </div>
  )
}

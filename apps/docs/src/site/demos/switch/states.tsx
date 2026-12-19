import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchStates() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Switch id="off" />
        <Label htmlFor="off">Kapalı</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="on" defaultChecked />
        <Label htmlFor="on">Açık</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="disabled-on" defaultChecked disabled />
        <Label htmlFor="disabled-on">Devre dışı</Label>
      </div>
    </div>
  )
}

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export default function SliderControlled() {
  const [value, setValue] = useState([60])
  return (
    <div className="w-72 space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="brightness">Parlaklık</Label>
        <span className="text-sm text-muted tabular-nums">{value[0]}%</span>
      </div>
      <Slider id="brightness" value={value} onValueChange={setValue} max={100} step={1} />
    </div>
  )
}

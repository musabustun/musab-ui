import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDefault() {
  return (
    <div className="w-full max-w-xs space-y-2">
      <Label htmlFor="name">Ad soyad</Label>
      <Input id="name" placeholder="Ada Lovelace" />
    </div>
  )
}

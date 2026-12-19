import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="space-y-2">
        <Label htmlFor="bio-invalid">Hakkında</Label>
        <Textarea id="bio-invalid" aria-invalid defaultValue="Çok kısa" />
        <p className="text-xs text-danger">En az 20 karakter yaz.</p>
      </div>
      <Textarea placeholder="Devre dışı" disabled />
    </div>
  )
}

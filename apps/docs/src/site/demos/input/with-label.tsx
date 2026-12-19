import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputWithLabel() {
  return (
    <div className="w-full max-w-xs space-y-2">
      <Label htmlFor="email">E-posta</Label>
      <Input id="email" type="email" placeholder="ornek@alanadi.com" aria-describedby="email-hint" />
      <p id="email-hint" className="text-xs text-muted">Seni asla spam'lemeyiz.</p>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverDefault() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Boyutlar</Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-3">
        <div className="grid gap-1">
          <h4 className="text-sm font-semibold">Boyutlar</h4>
          <p className="text-sm text-muted">Katmanın boyutunu ayarla.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pop-width">Genişlik</Label>
          <Input id="pop-width" defaultValue="320px" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pop-height">Yükseklik</Label>
          <Input id="pop-height" defaultValue="240px" />
        </div>
      </PopoverContent>
    </Popover>
  )
}

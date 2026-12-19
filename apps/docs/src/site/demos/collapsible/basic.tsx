import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleBasic() {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">3 depo yıldızladın</p>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">{open ? "Gizle" : "Göster"}</Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">musab-ui</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">tokens</div>
        <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">react-native-kit</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const TAGS = Array.from({ length: 30 }, (_, i) => `v1.${30 - i}.0`)

export default function ScrollAreaVertical() {
  return (
    <ScrollArea className="h-60 w-52 rounded-lg border border-border bg-surface">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-semibold">Sürümler</h4>
        {TAGS.map((tag) => (
          <div key={tag}>
            <div className="py-2 text-sm">{tag}</div>
            <Separator />
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

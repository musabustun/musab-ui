import { ScrollArea } from "@/components/ui/scroll-area"

const TILES = Array.from({ length: 12 }, (_, i) => i + 1)

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="w-full max-w-md rounded-lg border border-border bg-surface">
      <div className="flex w-max gap-3 p-4">
        {TILES.map((n) => (
          <div key={n} className="flex size-24 shrink-0 items-center justify-center rounded-md bg-primary-soft text-sm font-medium text-primary-soft-foreground">
            {n}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

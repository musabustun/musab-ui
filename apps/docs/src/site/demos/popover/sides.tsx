import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const SIDES = ["top", "right", "bottom", "left"] as const

export default function PopoverSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {SIDES.map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="soft">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} align="center" className="w-56 text-sm">
            Bu panel {side} tarafında açıldı.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}

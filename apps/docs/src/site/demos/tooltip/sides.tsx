import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const SIDES = ["top", "right", "bottom", "left"] as const

export default function TooltipSides() {
  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex flex-wrap gap-3">
        {SIDES.map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="soft">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Yön: {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

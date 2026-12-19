import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipIconButton() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Ayarlar">
            <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
              <circle cx="8" cy="8" r="2.25" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          Ayarlar <Kbd>⌘,</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

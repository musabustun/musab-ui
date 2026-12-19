import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipDefault() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Üzerine gel</Button>
        </TooltipTrigger>
        <TooltipContent>Yeni bir proje oluştur</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

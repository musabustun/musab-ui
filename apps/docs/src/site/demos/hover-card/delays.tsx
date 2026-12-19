import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDelays() {
  return (
    <div className="flex flex-wrap gap-3">
      <HoverCard openDelay={0} closeDelay={100}>
        <HoverCardTrigger asChild>
          <Button variant="soft">Anında</Button>
        </HoverCardTrigger>
        <HoverCardContent side="bottom" className="w-64 text-sm">openDelay 0 ms</HoverCardContent>
      </HoverCard>
      <HoverCard openDelay={700} closeDelay={200}>
        <HoverCardTrigger asChild>
          <Button variant="soft">Yavaş</Button>
        </HoverCardTrigger>
        <HoverCardContent side="bottom" className="w-64 text-sm">openDelay 700 ms</HoverCardContent>
      </HoverCard>
    </div>
  )
}

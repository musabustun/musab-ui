import { Badge } from "@/components/ui/badge"

export default function BadgeWithDot() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success">
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        Yayında
      </Badge>
      <Badge variant="warning">
        <span className="size-1.5 rounded-full bg-warning" aria-hidden="true" />
        İncelemede
      </Badge>
    </div>
  )
}

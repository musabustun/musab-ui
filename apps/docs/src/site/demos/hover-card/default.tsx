import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDefault() {
  return (
    <p className="text-sm">
      Tasarım sistemi{" "}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold text-primary-soft-foreground underline-offset-4 hover:underline">
            @musab
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>MU</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <h4 className="text-sm font-semibold">@musab</h4>
              <p className="text-sm text-muted">Arayüz ve tasarım sistemleri üzerine çalışıyor.</p>
              <span className="text-xs text-muted">Aralık 2026 tarihinde katıldı</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      tarafından geliştiriliyor.
    </p>
  )
}

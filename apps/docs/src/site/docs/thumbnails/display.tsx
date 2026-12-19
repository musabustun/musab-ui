import type { ReactNode } from "react"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Kbd } from "@/components/ui/kbd"
import { CircularProgress, Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

const link = "text-xs text-muted"
const row = "flex items-center gap-2"

/** Tiny live thumbnails for the /components index, keyed by slug. */
export const displayThumbnails: Record<string, ReactNode> = {
  avatar: (
    <AvatarGroup>
      {["MÜ", "AY", "EK"].map((p) => <Avatar key={p}><AvatarFallback>{p}</AvatarFallback></Avatar>)}
    </AvatarGroup>
  ),
  accordion: (
    <div className="pointer-events-none flex w-40 flex-col text-xs font-medium">
      <div className="flex items-center justify-between border-b border-border py-2">Soru bir <span className="text-muted">⌃</span></div>
      <div className="flex items-center justify-between border-b border-border py-2 text-muted">Soru iki <span>⌄</span></div>
      <div className="flex items-center justify-between py-2 text-muted">Soru üç <span>⌄</span></div>
    </div>
  ),
  collapsible: (
    <div className="pointer-events-none flex w-36 flex-col gap-1.5 text-xs">
      <div className="flex items-center justify-between font-medium">Detaylar <span className="text-muted">⌄</span></div>
      <div className="rounded-md border border-border bg-surface px-2 py-1.5">musab-ui</div>
      <div className="rounded-md border border-border bg-surface px-2 py-1.5">tokens</div>
    </div>
  ),
  separator: (
    <div className="pointer-events-none flex w-36 flex-col gap-2 text-xs">
      <span className="font-medium">Musab UI</span>
      <Separator />
      <span className="text-muted">Yumuşak ve sade</span>
    </div>
  ),
  table: (
    <div className="pointer-events-none w-44 overflow-hidden rounded-md border border-border bg-surface text-[10px]">
      <div className="grid grid-cols-3 border-b border-border bg-surface-2 px-2 py-1 font-medium uppercase text-muted"><span>Ad</span><span>Rol</span><span>Durum</span></div>
      {["Ayşe", "Mert", "Elif"].map((n) => (
        <div key={n} className="grid grid-cols-3 border-b border-border px-2 py-1.5 last:border-0"><span>{n}</span><span className="text-muted">Editör</span><span className="text-success-soft-foreground">Aktif</span></div>
      ))}
    </div>
  ),
  kbd: (
    <div className={`pointer-events-none ${row}`}><Kbd>⌘</Kbd><Kbd>K</Kbd></div>
  ),
  "scroll-area": (
    <div className="pointer-events-none relative h-24 w-32 overflow-hidden rounded-md border border-border bg-surface p-2 text-xs">
      {["v1.4.0", "v1.3.0", "v1.2.0", "v1.1.0", "v1.0.0"].map((v) => <div key={v} className="border-b border-border py-1.5 last:border-0">{v}</div>)}
      <div className="absolute top-2 right-1 h-8 w-1.5 rounded-full bg-border-strong" />
    </div>
  ),
  progress: (
    <div className="pointer-events-none flex items-center gap-4">
      <div className="w-28"><Progress value={64} aria-label="Önizleme" /></div>
      <CircularProgress size="sm" value={64} />
    </div>
  ),
  skeleton: (
    <div className="pointer-events-none flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2"><Skeleton className="h-3 w-24" /><Skeleton className="h-3 w-16" /></div>
    </div>
  ),
  spinner: (
    <div className="pointer-events-none"><Spinner size="lg" color="primary" /></div>
  ),
  alert: (
    <div className="pointer-events-none w-44"><Alert variant="success" className="p-3 text-xs"><AlertTitle>Kaydedildi</AlertTitle></Alert></div>
  ),
  pagination: (
    <div className="pointer-events-none flex items-center gap-1 text-xs font-medium">
      <span className="flex size-7 items-center justify-center rounded-md text-muted">‹</span>
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">1</span>
      <span className="flex size-7 items-center justify-center rounded-md">2</span>
      <span className="flex size-7 items-center justify-center rounded-md">3</span>
      <span className="flex size-7 items-center justify-center rounded-md text-muted">›</span>
    </div>
  ),
  breadcrumb: (
    <div className="pointer-events-none">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><span className={link}>Ana sayfa</span></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage className="text-xs">Ayarlar</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  ),
}

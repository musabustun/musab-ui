import type { ReactNode } from "react"

const PANEL = "rounded-lg border border-border bg-surface shadow-md"
const ITEM = "flex h-5 items-center rounded-sm px-1.5 text-[9px]"

function Menu({ danger }: { danger?: boolean }) {
  return (
    <div className={`${PANEL} w-24 p-1`}>
      <div className={`${ITEM} bg-surface-2`}>Profil</div>
      <div className={ITEM}>Ayarlar</div>
      <div className="my-0.5 h-px bg-border" />
      <div className={`${ITEM} ${danger ? "text-danger" : ""}`}>Çıkış</div>
    </div>
  )
}

function Toast({ tone, label }: { tone: string; label: string }) {
  return (
    <div className={`${PANEL} flex w-36 items-center gap-2 p-2`}>
      <span className={`size-5 shrink-0 rounded-full ${tone}`} />
      <div className="grid gap-1">
        <span className="text-[9px] font-semibold">{label}</span>
        <span className="h-1 w-14 rounded-full bg-surface-3" />
      </div>
    </div>
  )
}

/** Tiny static thumbnails for the /components index, keyed by slug. */
export const overlaysThumbnails: Record<string, ReactNode> = {
  tooltip: (
    <div className="flex flex-col items-center gap-1">
      <div className="rounded-md bg-foreground px-2 py-1 text-[9px] font-medium text-background">İpucu</div>
      <div className="h-6 w-16 rounded-md border border-border-strong" />
    </div>
  ),
  popover: (
    <div className="flex flex-col items-center gap-1.5">
      <div className="h-6 w-16 rounded-md bg-primary-soft" />
      <div className={`${PANEL} grid w-28 gap-1.5 p-2`}>
        <span className="h-1.5 w-12 rounded-full bg-foreground/70" />
        <span className="h-4 rounded-md bg-surface-2" />
      </div>
    </div>
  ),
  "hover-card": (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[10px] font-semibold text-primary-soft-foreground underline">@musab</span>
      <div className={`${PANEL} flex w-32 gap-2 p-2`}>
        <span className="size-6 shrink-0 rounded-full bg-primary-soft" />
        <div className="grid flex-1 content-center gap-1">
          <span className="h-1.5 w-10 rounded-full bg-foreground/70" />
          <span className="h-1 w-full rounded-full bg-surface-3" />
        </div>
      </div>
    </div>
  ),
  "dropdown-menu": (
    <div className="flex flex-col items-start gap-1">
      <div className="h-6 w-16 rounded-md border border-border-strong" />
      <Menu />
    </div>
  ),
  "context-menu": (
    <div className="flex items-start gap-1">
      <div className="h-14 w-14 rounded-lg border border-dashed border-border-strong" />
      <Menu danger />
    </div>
  ),
  drawer: (
    <div className="relative h-16 w-28 overflow-hidden rounded-md border border-border bg-surface-2">
      <div className="absolute inset-y-0 right-0 grid w-12 content-start gap-1.5 border-l border-border bg-surface p-2 shadow-md">
        <span className="h-1.5 w-8 rounded-full bg-foreground/70" />
        <span className="h-1 w-full rounded-full bg-surface-3" />
        <span className="h-1 w-6 rounded-full bg-surface-3" />
      </div>
    </div>
  ),
  toast: (
    <div className="grid gap-1.5">
      <Toast tone="bg-success-soft" label="Kaydedildi" />
      <Toast tone="bg-danger-soft" label="Bağlantı koptu" />
    </div>
  ),
}

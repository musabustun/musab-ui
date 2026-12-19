import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, type DrawerSide } from "@/components/ui/drawer"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Toaster, toast, type ToastVariant } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h2>
      {children}
    </section>
  )
}

const DRAWER_SIDES: { side: DrawerSide; label: string }[] = [
  { side: "right", label: "Sağ" },
  { side: "left", label: "Sol" },
  { side: "top", label: "Üst" },
  { side: "bottom", label: "Alt" },
]

const TOASTS: { variant: ToastVariant; label: string; title: string }[] = [
  { variant: "default", label: "Bilgi", title: "Bildirim gönderildi" },
  { variant: "success", label: "Başarılı", title: "Değişiklikler kaydedildi" },
  { variant: "warning", label: "Uyarı", title: "Depolama alanı doluyor" },
  { variant: "danger", label: "Hata", title: "Bağlantı kurulamadı" },
]

function TooltipDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Kısa bir ipucu metni</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Popover aç</Button>
      </PopoverTrigger>
      <PopoverContent className="space-y-3">
        <p className="text-sm font-semibold">Boyutlar</p>
        <p className="text-sm text-muted">Öğenin boyutlarını buradan ayarlayabilirsiniz.</p>
        <PopoverClose asChild>
          <Button size="sm">Tamam</Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}

function DropdownDemo() {
  const [notify, setNotify] = useState(true)
  const [view, setView] = useState("list")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Menü</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Hesabım</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Profil <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Ayarlar <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={notify} onCheckedChange={setNotify}>
          Bildirimler
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value={view} onValueChange={setView}>
          <DropdownMenuRadioItem value="list">Liste görünümü</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="grid">Izgara görünümü</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Paylaş</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>E-posta</DropdownMenuItem>
            <DropdownMenuItem>Bağlantıyı kopyala</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem variant="danger">Oturumu kapat</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 items-center justify-center rounded-lg border border-dashed border-border-strong text-sm text-muted select-none">
        Sağ tıklayın
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Geri <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Yenile <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Daha fazla</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Kaydet</ContextMenuItem>
            <ContextMenuItem>Yazdır</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">Sil</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href="#profil" className="text-sm font-semibold text-primary-soft-foreground underline-offset-4 hover:underline">
          @musab
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="space-y-1">
        <p className="text-sm font-semibold">Musab</p>
        <p className="text-sm text-muted">Kişisel bileşen kütüphanesinin sahibi.</p>
      </HoverCardContent>
    </HoverCard>
  )
}

function DrawerDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {DRAWER_SIDES.map(({ side, label }) => (
        <Drawer key={side}>
          <DrawerTrigger asChild>
            <Button variant="outline">{label}</Button>
          </DrawerTrigger>
          <DrawerContent side={side}>
            <DrawerHeader>
              <DrawerTitle>Filtreler</DrawerTitle>
              <DrawerDescription>Sonuçları daraltmak için seçenekleri düzenleyin.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="ghost">Vazgeç</Button>
              </DrawerClose>
              <DrawerClose asChild>
                <Button>Uygula</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  )
}

function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {TOASTS.map(({ variant, label, title }) => (
        <Button
          key={variant}
          variant="outline"
          onClick={() =>
            toast({
              title,
              description: "Bu bir örnek bildirimdir.",
              variant,
              action: variant === "danger" ? { label: "Tekrar dene", onClick: () => toast({ title: "Yeniden deneniyor" }) } : undefined,
            })
          }
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

export function OverlaysShowcase() {
  return (
    <TooltipProvider>
      <div className="space-y-10">
        <Section title="Tooltip"><TooltipDemo /></Section>
        <Section title="Popover"><PopoverDemo /></Section>
        <Section title="Dropdown Menu"><DropdownDemo /></Section>
        <Section title="Context Menu"><ContextMenuDemo /></Section>
        <Section title="Hover Card"><HoverCardDemo /></Section>
        <Section title="Drawer"><DrawerDemo /></Section>
        <Section title="Toast"><ToastDemo /></Section>
      </div>
      <Toaster />
    </TooltipProvider>
  )
}

import {
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator,
  ContextMenuShortcut, ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function ContextMenuDefault() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-lg border border-dashed border-border-strong text-sm text-muted select-none">
        Sağ tıkla
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Geri <ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem>İleri <ContextMenuShortcut>⌘]</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem disabled>Yenile</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">Sil</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

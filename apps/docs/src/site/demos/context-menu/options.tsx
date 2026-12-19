import { useState } from "react"
import {
  ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel,
  ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuSub,
  ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger,
} from "@/components/ui/context-menu"

export default function ContextMenuOptions() {
  const [grid, setGrid] = useState(true)
  const [sort, setSort] = useState("name")

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-lg border border-dashed border-border-strong text-sm text-muted select-none">
        Sağ tıkla
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Izgarayı göster</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Sırala</ContextMenuLabel>
        <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
          <ContextMenuRadioItem value="name">Ada göre</ContextMenuRadioItem>
          <ContextMenuRadioItem value="date">Tarihe göre</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>Paylaş</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Bağlantıyı kopyala</ContextMenuItem>
            <ContextMenuItem>E-posta</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  )
}

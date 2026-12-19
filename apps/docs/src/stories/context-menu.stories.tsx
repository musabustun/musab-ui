import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel,
  ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut,
  ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger,
} from "@/components/ui/context-menu"

const meta = {
  title: "Katmanlar/ContextMenu",
  component: ContextMenu,
  parameters: { layout: "centered" },
} satisfies Meta<typeof ContextMenu>

export default meta
type Story = StoryObj<typeof meta>

const AREA =
  "flex h-40 w-72 items-center justify-center rounded-lg border border-dashed border-border-strong text-sm text-muted select-none"

export const Default: Story = {
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className={AREA}>Sağ tıkla</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Geri <ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem>İleri <ContextMenuShortcut>⌘]</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem disabled>Yenile</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">Sil</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const WithOptions: Story = {
  render: function Render() {
    const [grid, setGrid] = useState(true)
    const [sort, setSort] = useState("name")
    return (
      <ContextMenu>
        <ContextMenuTrigger className={AREA}>Sağ tıkla</ContextMenuTrigger>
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
  },
}

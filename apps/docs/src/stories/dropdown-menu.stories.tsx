import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut,
  DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const meta = {
  title: "Katmanlar/DropdownMenu",
  component: DropdownMenu,
  parameters: { layout: "centered" },
  decorators: [(Story) => <div className="min-h-72 min-w-72 p-8"><Story /></div>],
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger asChild><Button variant="outline">Hesabım</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Hesap</DropdownMenuLabel>
        <DropdownMenuItem>Profil <DropdownMenuShortcut>⌘P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem>Ayarlar <DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem disabled>Faturalar</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">Çıkış yap</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const OpenByDefault: Story = {
  render: (args) => (
    <DropdownMenu {...args} defaultOpen modal={false}>
      <DropdownMenuTrigger asChild><Button variant="outline">Menü</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>Yeni dosya</DropdownMenuItem>
        <DropdownMenuItem>Aç</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">Sil</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const CheckboxAndRadio: Story = {
  render: function Render() {
    const [status, setStatus] = useState(true)
    const [panel, setPanel] = useState(false)
    const [density, setDensity] = useState("normal")
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline">Görünüm</Button></DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Göster</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={status} onCheckedChange={setStatus}>Durum çubuğu</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={panel} onCheckedChange={setPanel}>Yan panel</DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Yoğunluk</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
            <DropdownMenuRadioItem value="compact">Sıkı</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="normal">Normal</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="comfortable">Ferah</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
}

export const Submenu: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Dosya</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>Yeni dosya</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Dışa aktar</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>PDF</DropdownMenuItem>
            <DropdownMenuItem>PNG</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">Sil</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

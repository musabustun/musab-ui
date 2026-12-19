import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const meta = {
  title: "Katmanlar/Popover",
  component: Popover,
  parameters: { layout: "centered" },
  decorators: [(Story) => <div className="p-24"><Story /></div>],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">Boyutlar</Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-3">
        <div className="grid gap-1">
          <h4 className="text-sm font-semibold">Boyutlar</h4>
          <p className="text-sm text-muted">Katmanın boyutunu ayarla.</p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pop-w">Genişlik</Label>
          <Input id="pop-w" defaultValue="320px" />
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const OpenByDefault: Story = {
  render: (args) => (
    <Popover {...args} defaultOpen>
      <PopoverTrigger asChild>
        <Button>Açık gelir</Button>
      </PopoverTrigger>
      <PopoverContent className="text-sm">Panel ilk render'da açık.</PopoverContent>
    </Popover>
  ),
}

export const Sides: Story = {
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="soft">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-56 text-sm">Bu panel {side} tarafında açıldı.</PopoverContent>
        </Popover>
      ))}
    </div>
  ),
}

export const WithClose: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Bildirimleri kapat</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <p className="text-sm">Bu sohbetin bildirimleri sessize alınacak.</p>
        <div className="flex justify-end gap-2">
          <PopoverClose asChild><Button size="sm" variant="ghost">Vazgeç</Button></PopoverClose>
          <PopoverClose asChild><Button size="sm">Sessize al</Button></PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

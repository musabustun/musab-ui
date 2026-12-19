import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter,
  DrawerHeader, DrawerTitle, DrawerTrigger, type DrawerSide,
} from "@/components/ui/drawer"

const meta = {
  title: "Katmanlar/Drawer",
  component: Drawer,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

function Panel({ side }: { side: DrawerSide }) {
  return (
    <DrawerContent side={side}>
      <DrawerHeader>
        <DrawerTitle>Profili düzenle</DrawerTitle>
        <DrawerDescription>Değişikliklerin hesabına uygulanır.</DrawerDescription>
      </DrawerHeader>
      <div className="grid gap-2">
        <Label htmlFor={`drawer-${side}`}>Ad</Label>
        <Input id={`drawer-${side}`} defaultValue="Musab" />
      </div>
      <DrawerFooter>
        <DrawerClose asChild><Button variant="ghost">Vazgeç</Button></DrawerClose>
        <Button>Kaydet</Button>
      </DrawerFooter>
    </DrawerContent>
  )
}

export const Default: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild><Button variant="outline">Profili düzenle</Button></DrawerTrigger>
      <Panel side="right" />
    </Drawer>
  ),
}

export const OpenByDefault: Story = {
  render: (args) => (
    <Drawer {...args} defaultOpen>
      <Panel side="right" />
    </Drawer>
  ),
}

export const Left: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild><Button variant="soft">Sol</Button></DrawerTrigger>
      <Panel side="left" />
    </Drawer>
  ),
}

export const Top: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild><Button variant="soft">Üst</Button></DrawerTrigger>
      <Panel side="top" />
    </Drawer>
  ),
}

export const Bottom: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild><Button variant="soft">Alt</Button></DrawerTrigger>
      <Panel side="bottom" />
    </Drawer>
  ),
}

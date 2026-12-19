import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

const meta = {
  title: "Katmanlar/HoverCard",
  component: HoverCard,
  parameters: { layout: "centered" },
  decorators: [(Story) => <div className="p-24"><Story /></div>],
} satisfies Meta<typeof HoverCard>

export default meta
type Story = StoryObj<typeof meta>

const Profile = () => (
  <div className="flex gap-3">
    <Avatar><AvatarFallback>MU</AvatarFallback></Avatar>
    <div className="grid gap-1">
      <h4 className="text-sm font-semibold">@musab</h4>
      <p className="text-sm text-muted">Arayüz ve tasarım sistemleri üzerine çalışıyor.</p>
    </div>
  </div>
)

export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-semibold text-primary-soft-foreground hover:underline">@musab</a>
      </HoverCardTrigger>
      <HoverCardContent><Profile /></HoverCardContent>
    </HoverCard>
  ),
}

export const OpenByDefault: Story = {
  render: (args) => (
    <HoverCard {...args} defaultOpen>
      <HoverCardTrigger asChild>
        <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-semibold text-primary-soft-foreground hover:underline">@musab</a>
      </HoverCardTrigger>
      <HoverCardContent><Profile /></HoverCardContent>
    </HoverCard>
  ),
}

export const Delays: Story = {
  render: () => (
    <div className="flex gap-3">
      <HoverCard openDelay={0} closeDelay={100}>
        <HoverCardTrigger asChild><Button variant="soft">Anında</Button></HoverCardTrigger>
        <HoverCardContent side="bottom" className="w-64 text-sm">openDelay 0 ms</HoverCardContent>
      </HoverCard>
      <HoverCard openDelay={700} closeDelay={200}>
        <HoverCardTrigger asChild><Button variant="soft">Yavaş</Button></HoverCardTrigger>
        <HoverCardContent side="bottom" className="w-64 text-sm">openDelay 700 ms</HoverCardContent>
      </HoverCard>
    </div>
  ),
}

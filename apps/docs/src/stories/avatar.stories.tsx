import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"

const meta = {
  title: "Gösterim/Avatar",
  component: Avatar,
  args: { size: "md", ring: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    ring: { control: "boolean" },
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>MÜ</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <Avatar key={s} {...args} size={s}><AvatarFallback>MÜ</AvatarFallback></Avatar>
      ))}
    </div>
  ),
}

export const WithRing: Story = { args: { ring: true } }

export const FallbackOnBrokenImage: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/does-not-exist.png" alt="Ayşe Yılmaz" />
      <AvatarFallback>AY</AvatarFallback>
    </Avatar>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup max={4}>
      {["MÜ", "AY", "EK", "CD", "ZT", "BK"].map((p) => (
        <Avatar key={p}><AvatarFallback>{p}</AvatarFallback></Avatar>
      ))}
    </AvatarGroup>
  ),
}

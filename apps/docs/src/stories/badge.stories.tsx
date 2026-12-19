import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@/components/ui/badge"

const VARIANTS = ["primary", "success", "warning", "danger", "neutral"] as const

const meta = {
  title: "Gösterim/Badge",
  component: Badge,
  args: { children: "Yeni" },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    appearance: { control: "inline-radio", options: ["soft", "solid"] },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Soft: Story = {
  render: (args) => (
    <div className="flex gap-2">
      {VARIANTS.map((v) => (
        <Badge key={v} {...args} variant={v} appearance="soft">{v}</Badge>
      ))}
    </div>
  ),
}

export const Solid: Story = {
  render: (args) => (
    <div className="flex gap-2">
      {VARIANTS.map((v) => (
        <Badge key={v} {...args} variant={v} appearance="solid">{v}</Badge>
      ))}
    </div>
  ),
}

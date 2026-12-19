import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Toggle } from "@/components/ui/toggle"

const meta = {
  title: "Formlar/Toggle",
  component: Toggle,
  args: { children: "Kalın", "aria-label": "Kalın yazı", onPressedChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["ghost", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    pressed: { control: false },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Toggle {...args} variant="ghost" defaultPressed>Ghost</Toggle>
      <Toggle {...args} variant="outline" defaultPressed>Outline</Toggle>
      <Toggle {...args} variant="outline">Kapalı</Toggle>
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Toggle {...args} variant="outline" size="sm">Küçük</Toggle>
      <Toggle {...args} variant="outline" size="md">Orta</Toggle>
      <Toggle {...args} variant="outline" size="lg">Büyük</Toggle>
    </div>
  ),
}

export const Pressed: Story = { args: { defaultPressed: true, variant: "outline" } }

export const Disabled: Story = { args: { disabled: true, variant: "outline" } }

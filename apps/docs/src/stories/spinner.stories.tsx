import type { Meta, StoryObj } from "@storybook/react-vite"
import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "Geri bildirim/Spinner",
  component: Spinner,
  args: { size: "md", color: "primary", label: "Yükleniyor" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    color: { control: "inline-radio", options: ["current", "primary"] },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      {(["sm", "md", "lg"] as const).map((s) => <Spinner key={s} {...args} size={s} />)}
    </div>
  ),
}

export const CurrentColor: Story = {
  args: { color: "current" },
  render: (args) => (
    <div className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
      <Spinner {...args} size="sm" />
      Gönderiliyor
    </div>
  ),
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircularProgress, Progress } from "@/components/ui/progress"

const COLORS = ["primary", "success", "warning", "danger"] as const

const meta = {
  title: "Geri bildirim/Progress",
  component: Progress,
  args: { value: 60, size: "md", color: "primary", label: "Yükleme", showValue: true },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    color: { control: "select", options: [...COLORS] },
    showValue: { control: "boolean" },
  },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Colors: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {COLORS.map((c) => <Progress key={c} {...args} color={c} label={c} />)}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((s) => <Progress key={s} {...args} size={s} label={s} />)}
    </div>
  ),
}

export const Indeterminate: Story = { args: { value: null, showValue: false, label: "Hazırlanıyor" } }

export const Circular: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <CircularProgress size="sm" value={35} />
      <CircularProgress size="md" value={60} showValue />
      <CircularProgress size="lg" value={85} color="success" showValue />
      <CircularProgress size="md" label="Yükleniyor" />
    </div>
  ),
}

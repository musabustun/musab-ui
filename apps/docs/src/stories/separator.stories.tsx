import type { Meta, StoryObj } from "@storybook/react-vite"
import { Separator } from "@/components/ui/separator"

const meta = {
  title: "Gösterim/Separator",
  component: Separator,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    decorative: { control: "boolean" },
  },
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="w-72">
      <h4 className="text-sm font-semibold">Musab UI</h4>
      <p className="text-sm text-muted">Yumuşak ve sade bileşenler.</p>
      <Separator {...args} className="my-4" />
      <p className="text-sm text-muted">Kodun sende.</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Belgeler</span>
      <Separator orientation="vertical" />
      <span>Bileşenler</span>
      <Separator orientation="vertical" />
      <span>Storybook</span>
    </div>
  ),
}

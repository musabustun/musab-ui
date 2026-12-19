import type { Meta, StoryObj } from "@storybook/react-vite"
import { Kbd } from "@/components/ui/kbd"

const meta = {
  title: "Gösterim/Kbd",
  component: Kbd,
  args: { children: "K" },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Combination: Story = {
  render: () => (
    <p className="flex items-center gap-1.5 text-sm text-muted">
      Komut menüsü için <Kbd>⌘</Kbd> <Kbd>K</Kbd>
    </p>
  ),
}

export const Wide: Story = { args: { children: "Esc" } }

import type { Meta, StoryObj } from "@storybook/react-vite"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

const meta = {
  title: "Formlar/Label",
  component: Label,
  args: { children: "Kullanıcı adı" },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithInput: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-2">
      <Label {...args} htmlFor="username" />
      <Input id="username" placeholder="musab" />
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Koşulları kabul ediyorum</Label>
    </div>
  ),
}

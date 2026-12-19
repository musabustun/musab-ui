import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Formlar/Checkbox",
  component: Checkbox,
  argTypes: { disabled: { control: "boolean" } },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { "aria-label": "Seç" } }

export const Checked: Story = { args: { defaultChecked: true, "aria-label": "Seçili" } }

export const Indeterminate: Story = { args: { checked: "indeterminate", "aria-label": "Kısmen seçili" } }

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-4">
      <Checkbox disabled aria-label="Devre dışı" />
      <Checkbox disabled defaultChecked aria-label="Devre dışı seçili" />
    </div>
  ),
}

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox {...args} id="newsletter" />
      <Label htmlFor="newsletter">Bültene abone ol</Label>
    </div>
  ),
}

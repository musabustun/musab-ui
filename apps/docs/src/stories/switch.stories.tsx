import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Formlar/Switch",
  component: Switch,
  argTypes: { disabled: { control: "boolean" } },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { "aria-label": "Aç/kapat" } }

export const Checked: Story = { args: { defaultChecked: true, "aria-label": "Açık" } }

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-4">
      <Switch disabled aria-label="Devre dışı" />
      <Switch disabled defaultChecked aria-label="Devre dışı açık" />
    </div>
  ),
}

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Switch {...args} id="notifications" defaultChecked />
      <Label htmlFor="notifications">Bildirimler</Label>
    </div>
  ),
}

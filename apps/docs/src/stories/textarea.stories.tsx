import type { Meta, StoryObj } from "@storybook/react-vite"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Formlar/Textarea",
  component: Textarea,
  args: { placeholder: "Bir şeyler yaz..." },
  argTypes: { disabled: { control: "boolean" }, rows: { control: "number" } },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "Çok kısa" } }

export const Disabled: Story = { args: { disabled: true, defaultValue: "Düzenlenemez" } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Label htmlFor="bio">Hakkında</Label>
      <Textarea {...args} id="bio" />
    </div>
  ),
}

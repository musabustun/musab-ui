import type { Meta, StoryObj } from "@storybook/react-vite"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Formlar/Input",
  component: Input,
  args: { placeholder: "ornek@musabustun.dev" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    type: { control: "select", options: ["text", "email", "password", "number", "search"] },
    disabled: { control: "boolean" },
  },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Input {...args} size="sm" placeholder="Küçük" />
      <Input {...args} size="md" placeholder="Orta" />
      <Input {...args} size="lg" placeholder="Büyük" />
    </div>
  ),
}

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "geçersiz-adres" },
}

export const Disabled: Story = { args: { disabled: true, defaultValue: "Düzenlenemez" } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Label htmlFor="email">E-posta</Label>
      <Input {...args} id="email" type="email" />
    </div>
  ),
}

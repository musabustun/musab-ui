import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldDescription, FieldError } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Formlar/Select",
  component: Select,
  args: { onValueChange: fn() },
  argTypes: {
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    value: { control: false },
  },
  render: (args) => (
    <div className="w-64">
      <Select {...args}>
        <SelectTrigger aria-label="Meyve">
          <SelectValue placeholder="Bir meyve seç" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="elma">Elma</SelectItem>
          <SelectItem value="armut">Armut</SelectItem>
          <SelectItem value="kiraz">Kiraz</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-64 flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Select key={size} {...args} defaultValue="tr">
          <SelectTrigger size={size} aria-label={`Dil (${size})`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tr">Türkçe</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  ),
}

export const Groups: Story = {
  render: (args) => (
    <div className="w-64">
      <Select {...args}>
        <SelectTrigger aria-label="Saat dilimi">
          <SelectValue placeholder="Saat dilimi seç" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Avrupa</SelectLabel>
            <SelectItem value="istanbul">İstanbul</SelectItem>
            <SelectItem value="berlin">Berlin</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Amerika</SelectLabel>
            <SelectItem value="ny">New York</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Disabled: Story = { args: { disabled: true } }

export const Invalid: Story = {
  render: (args) => (
    <Field className="w-64">
      <Label htmlFor="inv">Ülke</Label>
      <Select {...args}>
        <SelectTrigger id="inv" aria-invalid="true" aria-describedby="inv-err">
          <SelectValue placeholder="Seç" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="tr">Türkiye</SelectItem>
        </SelectContent>
      </Select>
      <FieldError id="inv-err">Bir ülke seçmelisin.</FieldError>
    </Field>
  ),
}

export const InField: Story = {
  render: (args) => (
    <Field className="w-64">
      <Label htmlFor="plan">Plan</Label>
      <Select {...args} defaultValue="pro">
        <SelectTrigger id="plan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Ücretsiz</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>İstediğin zaman değiştirebilirsin.</FieldDescription>
    </Field>
  ),
}

export const OpenByDefault: Story = {
  args: { defaultOpen: true },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="min-h-64"><Story /></div>],
}

import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const OPTIONS = [
  { value: "light", label: "Açık" },
  { value: "dark", label: "Koyu" },
  { value: "system", label: "Sistem" },
]

const meta = {
  title: "Formlar/RadioGroup",
  component: RadioGroup,
  args: { defaultValue: "system", "aria-label": "Tema", onValueChange: fn() },
  argTypes: {
    disabled: { control: "boolean" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    value: { control: false },
  },
  render: (args) => (
    <RadioGroup {...args}>
      {OPTIONS.map((o) => (
        <div key={o.value} className="flex items-center gap-3">
          <RadioGroupItem value={o.value} id={`r-${o.value}`} />
          <Label htmlFor={`r-${o.value}`}>{o.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Horizontal: Story = {
  args: { orientation: "horizontal", className: "flex gap-6" },
}

export const Disabled: Story = { args: { disabled: true } }

export const DisabledItem: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="a">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="a" id="d-a" />
        <Label htmlFor="d-a">Seçili</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="b" id="d-b" disabled />
        <Label htmlFor="d-b">Devre dışı</Label>
      </div>
    </RadioGroup>
  ),
}

export const Cards: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="pro" className="w-full max-w-sm">
      {[
        { value: "starter", title: "Başlangıç", hint: "Kişisel projeler için." },
        { value: "pro", title: "Pro", hint: "Büyüyen ekipler için." },
      ].map((p) => (
        <Label
          key={p.value}
          htmlFor={`c-${p.value}`}
          className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-surface p-4 has-[[data-state=checked]]:border-primary"
        >
          <RadioGroupItem value={p.value} id={`c-${p.value}`} className="mt-0.5" />
          <span className="space-y-1">
            <span className="block text-sm font-medium">{p.title}</span>
            <span className="block text-xs font-normal text-muted">{p.hint}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  ),
}

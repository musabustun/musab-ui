import type { Meta, StoryObj } from "@storybook/react-vite"
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/ui/toggle-group"

const SINGLE = { type: "single" } as const

const meta = {
  title: "Formlar/ToggleGroup",
  component: ToggleGroup,
  args: { type: "single", defaultValue: "center", variant: "outline", size: "md", "aria-label": "Hizalama" },
  argTypes: {
    type: { control: "inline-radio", options: ["single", "multiple"] },
    variant: { control: "inline-radio", options: ["ghost", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    value: { control: false },
    defaultValue: { control: false },
  },
  render: (args) => (
    <ToggleGroup {...(args as ToggleGroupProps)}>
      <ToggleGroupItem value="left">Sol</ToggleGroupItem>
      <ToggleGroupItem value="center">Orta</ToggleGroupItem>
      <ToggleGroupItem value="right">Sağ</ToggleGroupItem>
    </ToggleGroup>
  ),
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Ghost: Story = { args: { variant: "ghost" } }

export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["bold", "italic"], "aria-label": "Metin biçimi" } as never,
  render: (args) => (
    <ToggleGroup {...(args as ToggleGroupProps)}>
      <ToggleGroupItem value="bold" aria-label="Kalın"><strong>B</strong></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="İtalik"><em>I</em></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Altı çizili"><u>U</u></ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ToggleGroup key={size} {...SINGLE} variant={args.variant} disabled={args.disabled} defaultValue="day" size={size}>
          <ToggleGroupItem value="day">Gün</ToggleGroupItem>
          <ToggleGroupItem value="week">Hafta</ToggleGroupItem>
          <ToggleGroupItem value="month">Ay</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
}

export const Disabled: Story = { args: { disabled: true } }

export const DisabledItem: Story = {
  render: (args) => (
    <ToggleGroup {...SINGLE} variant={args.variant} disabled={args.disabled} defaultValue="a">
      <ToggleGroupItem value="a">A</ToggleGroupItem>
      <ToggleGroupItem value="b" disabled>B</ToggleGroupItem>
      <ToggleGroupItem value="c">C</ToggleGroupItem>
    </ToggleGroup>
  ),
}

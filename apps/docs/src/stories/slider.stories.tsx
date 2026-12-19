import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const meta = {
  title: "Formlar/Slider",
  component: Slider,
  args: { defaultValue: [40], max: 100, step: 1, "aria-label": "Ses", onValueChange: fn() },
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    disabled: { control: "boolean" },
    value: { control: false },
  },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Range: Story = { args: { defaultValue: [20, 70], step: 5, "aria-label": "Fiyat aralığı" } }

export const Stepped: Story = { args: { defaultValue: [50], step: 25 } }

export const Disabled: Story = { args: { disabled: true } }

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState([60])
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="brightness">Parlaklık</Label>
          <span className="text-sm text-muted tabular-nums">{value[0]}%</span>
        </div>
        <Slider {...args} id="brightness" defaultValue={undefined} value={value} onValueChange={setValue} />
      </div>
    )
  },
}

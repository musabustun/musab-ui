import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const VARIANTS = ["primary", "success", "warning", "danger", "neutral"] as const

const meta = {
  title: "Geri bildirim/Alert",
  component: Alert,
  args: { variant: "primary", appearance: "soft" },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    appearance: { control: "inline-radio", options: ["soft", "bordered"] },
    onClose: { control: false },
  },
  decorators: [(Story) => <div className="w-[480px]"><Story /></div>],
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Bilgi</AlertTitle>
      <AlertDescription>Yeni sürüm yayınlandı.</AlertDescription>
    </Alert>
  ),
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

function All({ appearance }: { appearance: "soft" | "bordered" }) {
  return (
    <div className="flex flex-col gap-3">
      {VARIANTS.map((v) => (
        <Alert key={v} variant={v} appearance={appearance}>
          <AlertTitle>{v}</AlertTitle>
          <AlertDescription>Kısa ve net bir açıklama.</AlertDescription>
        </Alert>
      ))}
    </div>
  )
}

export const Soft: Story = { render: () => <All appearance="soft" /> }
export const Bordered: Story = { render: () => <All appearance="bordered" /> }

export const Closable: Story = {
  args: { variant: "warning", onClose: fn() },
}

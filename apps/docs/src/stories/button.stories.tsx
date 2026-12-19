import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { Button } from "@/components/ui/button"

const meta = {
  title: "Formlar/Button",
  component: Button,
  args: { children: "Kaydet", onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "soft", "outline", "ghost", "danger", "danger-soft"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "icon"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    asChild: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["solid", "soft", "outline", "ghost", "danger", "danger-soft"] as const).map((v) => (
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Küçük</Button>
      <Button {...args} size="md">Orta</Button>
      <Button {...args} size="lg">Büyük</Button>
      <Button {...args} size="icon" aria-label="Ekle">+</Button>
    </div>
  ),
}

export const Loading: Story = { args: { loading: true, children: "Kaydediliyor" } }

export const Disabled: Story = { args: { disabled: true } }

export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild variant="outline">
      <a href="https://ui.musabustun.dev">Dokümantasyona git</a>
    </Button>
  ),
}

export const Destructive: Story = { args: { variant: "danger", children: "Hesabı sil" } }

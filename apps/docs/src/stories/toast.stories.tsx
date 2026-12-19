import { useEffect } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Toaster, toast, type ToastVariant } from "@/components/ui/toast"

const meta = {
  title: "Katmanlar/Toast",
  component: Toaster,
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

const VARIANTS: { variant: ToastVariant; title: string; description: string }[] = [
  { variant: "default", title: "Taslak kaydedildi", description: "Değişikliklerin güvende." },
  { variant: "success", title: "Gönderildi", description: "Mesajın iletildi." },
  { variant: "warning", title: "Depolama dolmak üzere", description: "%90 kullanıldı." },
  { variant: "danger", title: "Bağlantı koptu", description: "Tekrar denemelisin." },
]

export const Default: Story = {
  render: () => <Button variant="outline" onClick={() => toast({ title: "Taslak kaydedildi", description: "Değişikliklerin güvende." })}>Toast göster</Button>,
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {VARIANTS.map((v) => (
        <Button key={v.variant} variant="soft" onClick={() => toast(v)}>{v.variant}</Button>
      ))}
    </div>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          variant: "danger",
          title: "Dosya silindi",
          description: "rapor.pdf çöp kutusuna taşındı.",
          action: { label: "Geri al", onClick: () => toast({ variant: "success", title: "Geri alındı" }) },
        })
      }
    >
      Eylemli toast
    </Button>
  ),
}

function ShownOnMount() {
  useEffect(() => {
    toast({ variant: "success", title: "Hazır", description: "Toast görünür.", duration: 600000 })
  }, [])
  return <span className="text-sm text-muted">Sağ altta bir toast açık.</span>
}

export const OpenByDefault: Story = {
  render: () => <ShownOnMount />,
}

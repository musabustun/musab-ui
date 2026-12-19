import type { Meta, StoryObj } from "@storybook/react-vite"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const meta = {
  title: "Gösterim/ScrollArea",
  component: ScrollArea,
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-60 w-52 rounded-lg border border-border bg-surface">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-semibold">Sürümler</h4>
        {Array.from({ length: 30 }, (_, i) => `v1.${30 - i}.0`).map((tag) => (
          <div key={tag}>
            <div className="py-2 text-sm">{tag}</div>
            <Separator />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <ScrollArea className="w-96 rounded-lg border border-border bg-surface">
      <div className="flex w-max gap-3 p-4">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
          <div key={n} className="flex size-24 shrink-0 items-center justify-center rounded-md bg-primary-soft text-sm font-medium text-primary-soft-foreground">
            {n}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

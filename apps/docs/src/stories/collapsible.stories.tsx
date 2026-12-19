import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const meta = {
  title: "Gösterim/Collapsible",
  component: Collapsible,
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

function Demo(props: { defaultOpen?: boolean; disabled?: boolean }) {
  const [open, setOpen] = useState(props.defaultOpen ?? false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} disabled={props.disabled} className="w-80 space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">3 depo yıldızladın</p>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">{open ? "Gizle" : "Göster"}</Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">musab-ui</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">tokens</div>
        <div className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm">react-native-kit</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const Default: Story = { render: () => <Demo /> }
export const OpenByDefault: Story = { render: () => <Demo defaultOpen /> }
export const Disabled: Story = { render: () => <Demo disabled /> }

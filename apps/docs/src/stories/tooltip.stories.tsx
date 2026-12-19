import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const meta = {
  title: "Katmanlar/Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="p-16">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline">Üzerine gel</Button>
      </TooltipTrigger>
      <TooltipContent>Yeni bir proje oluştur</TooltipContent>
    </Tooltip>
  ),
}

export const OpenByDefault: Story = {
  render: (args) => (
    <Tooltip {...args} defaultOpen>
      <TooltipTrigger asChild>
        <Button variant="outline">Açık gelir</Button>
      </TooltipTrigger>
      <TooltipContent>Her zaman görünür</TooltipContent>
    </Tooltip>
  ),
}

export const Sides: Story = {
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="soft">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Yön: {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

export const WithShortcut: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Ayarlar">⚙</Button>
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-2">
        Ayarlar <Kbd>⌘,</Kbd>
      </TooltipContent>
    </Tooltip>
  ),
}

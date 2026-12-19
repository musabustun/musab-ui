import { Separator } from "@/components/ui/separator"

export default function SeparatorVertical() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Belgeler</span>
      <Separator orientation="vertical" />
      <span>Bileşenler</span>
      <Separator orientation="vertical" />
      <span>Storybook</span>
    </div>
  )
}

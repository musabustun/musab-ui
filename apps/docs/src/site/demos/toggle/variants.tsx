import { Toggle } from "@/components/ui/toggle"

export default function ToggleVariants() {
  return (
    <div className="flex items-center gap-3">
      <Toggle variant="ghost" defaultPressed>Ghost</Toggle>
      <Toggle variant="outline" defaultPressed>Outline</Toggle>
      <Toggle variant="outline">Kapalı</Toggle>
    </div>
  )
}

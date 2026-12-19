import { Toggle } from "@/components/ui/toggle"

export default function ToggleStates() {
  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" disabled>Devre dışı</Toggle>
      <Toggle variant="outline" disabled defaultPressed>Basılı ve kapalı</Toggle>
    </div>
  )
}

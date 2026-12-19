import { Toggle } from "@/components/ui/toggle"

export default function ToggleSizes() {
  return (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" size="sm">Küçük</Toggle>
      <Toggle variant="outline" size="md">Orta</Toggle>
      <Toggle variant="outline" size="lg">Büyük</Toggle>
    </div>
  )
}

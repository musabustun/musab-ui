import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const SIZES = ["sm", "md", "lg"] as const

export default function ToggleGroupSizes() {
  return (
    <div className="flex flex-col items-start gap-3">
      {SIZES.map((size) => (
        <ToggleGroup key={size} type="single" defaultValue="day" variant="outline" size={size} aria-label={`Aralık (${size})`}>
          <ToggleGroupItem value="day">Gün</ToggleGroupItem>
          <ToggleGroupItem value="week">Hafta</ToggleGroupItem>
          <ToggleGroupItem value="month">Ay</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  )
}

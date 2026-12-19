import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupStates() {
  return (
    <div className="flex flex-col items-start gap-3">
      <ToggleGroup type="single" defaultValue="a" variant="outline" aria-label="Tek öğe kapalı">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b" disabled>B</ToggleGroupItem>
        <ToggleGroupItem value="c">C</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="a" variant="outline" disabled aria-label="Tüm grup kapalı">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

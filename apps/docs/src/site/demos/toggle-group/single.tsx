import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupSingle() {
  return (
    <ToggleGroup type="single" defaultValue="center" variant="outline" aria-label="Hizalama">
      <ToggleGroupItem value="left">Sol</ToggleGroupItem>
      <ToggleGroupItem value="center">Orta</ToggleGroupItem>
      <ToggleGroupItem value="right">Sağ</ToggleGroupItem>
    </ToggleGroup>
  )
}

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function ToggleGroupMultiple() {
  return (
    <ToggleGroup type="multiple" defaultValue={["bold", "italic"]} aria-label="Metin biçimi">
      <ToggleGroupItem value="bold" aria-label="Kalın"><strong>B</strong></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="İtalik"><em>I</em></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Altı çizili"><u>U</u></ToggleGroupItem>
    </ToggleGroup>
  )
}

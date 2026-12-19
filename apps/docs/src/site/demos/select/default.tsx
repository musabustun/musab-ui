import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SelectDefault() {
  return (
    <div className="w-64">
      <Select>
        <SelectTrigger aria-label="Meyve">
          <SelectValue placeholder="Bir meyve seç" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="elma">Elma</SelectItem>
          <SelectItem value="armut">Armut</SelectItem>
          <SelectItem value="kiraz">Kiraz</SelectItem>
          <SelectItem value="nar">Nar</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

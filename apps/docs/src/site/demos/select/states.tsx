import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SelectStates() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Select disabled>
        <SelectTrigger aria-label="Devre dışı">
          <SelectValue placeholder="Devre dışı" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger aria-label="Geçersiz" aria-invalid="true">
          <SelectValue placeholder="Geçersiz seçim" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">Seçenek A</SelectItem>
          <SelectItem value="b" disabled>Seçenek B (kapalı)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

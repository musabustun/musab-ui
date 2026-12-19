import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectGroups() {
  return (
    <div className="w-64">
      <Select>
        <SelectTrigger aria-label="Saat dilimi">
          <SelectValue placeholder="Saat dilimi seç" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Avrupa</SelectLabel>
            <SelectItem value="istanbul">İstanbul (UTC+3)</SelectItem>
            <SelectItem value="berlin">Berlin (UTC+1)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Amerika</SelectLabel>
            <SelectItem value="ny">New York (UTC-5)</SelectItem>
            <SelectItem value="la">Los Angeles (UTC-8)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const SIZES = ["sm", "md", "lg"] as const

export default function SelectSizes() {
  return (
    <div className="flex w-64 flex-col gap-3">
      {SIZES.map((size) => (
        <Select key={size} defaultValue="tr">
          <SelectTrigger size={size} aria-label={`Dil (${size})`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tr">Türkçe</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  )
}

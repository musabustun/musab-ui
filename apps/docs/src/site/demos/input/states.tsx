import { Input } from "@/components/ui/input"

export default function InputStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input defaultValue="ada@lovelace.dev" />
      <Input placeholder="Hatalı alan" aria-invalid defaultValue="ada@" />
      <Input placeholder="Devre dışı" disabled />
    </div>
  )
}

import { Slider } from "@/components/ui/slider"

export default function SliderStates() {
  return (
    <div className="flex w-72 flex-col gap-6">
      <Slider defaultValue={[30]} disabled aria-label="Devre dışı" />
      <Slider defaultValue={[50]} step={25} aria-label="Adımlı" />
    </div>
  )
}

import { Slider } from "@/components/ui/slider"

export default function SliderRange() {
  return (
    <div className="w-72">
      <Slider defaultValue={[20, 70]} max={100} step={5} minStepsBetweenThumbs={1} aria-label="Fiyat aralığı" />
    </div>
  )
}

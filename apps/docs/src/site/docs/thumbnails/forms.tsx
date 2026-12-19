import type { ReactNode } from "react"
import { Field, FieldDescription } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/** Tiny live thumbnails for the /components index, keyed by slug. */
export const formsThumbnails: Record<string, ReactNode> = {
  select: (
    <div className="pointer-events-none w-40">
      <Select>
        <SelectTrigger size="sm" tabIndex={-1} aria-hidden="true"><SelectValue placeholder="Seç…" /></SelectTrigger>
      </Select>
    </div>
  ),
  "radio-group": (
    <RadioGroup defaultValue="a" className="pointer-events-none gap-2" aria-hidden="true">
      <div className="flex items-center gap-2 text-sm"><RadioGroupItem value="a" tabIndex={-1} />Açık</div>
      <div className="flex items-center gap-2 text-sm"><RadioGroupItem value="b" tabIndex={-1} />Koyu</div>
    </RadioGroup>
  ),
  slider: <div className="pointer-events-none w-40"><Slider defaultValue={[60]} tabIndex={-1} aria-hidden="true" /></div>,
  toggle: <div className="pointer-events-none"><Toggle variant="outline" defaultPressed tabIndex={-1}>Kalın</Toggle></div>,
  "toggle-group": (
    <ToggleGroup type="single" defaultValue="b" variant="outline" size="sm" className="pointer-events-none" aria-hidden="true">
      <ToggleGroupItem value="a" tabIndex={-1}>Gün</ToggleGroupItem>
      <ToggleGroupItem value="b" tabIndex={-1}>Hafta</ToggleGroupItem>
    </ToggleGroup>
  ),
  field: (
    <Field className="pointer-events-none w-40 gap-1.5">
      <Label className="text-xs">E-posta</Label>
      <span className="h-8 rounded-md bg-surface-2" />
      <FieldDescription>Yardım metni</FieldDescription>
    </Field>
  ),
}

import { useState, type ReactNode } from "react"
import { Label } from "@/components/ui/label"
import { Field, FieldDescription, FieldError } from "@/components/ui/field"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h2>
      {children}
    </section>
  )
}

const SIZES = ["sm", "md", "lg"] as const
const PLANS = [
  ["a", "Başlangıç"],
  ["b", "Profesyonel"],
  ["c", "Kurumsal"],
] as const

function SelectOptions() {
  return (
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Meyveler</SelectLabel>
        <SelectItem value="elma">Elma</SelectItem>
        <SelectItem value="armut">Armut</SelectItem>
        <SelectItem value="muz" disabled>
          Muz (tükendi)
        </SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup>
        <SelectLabel>Sebzeler</SelectLabel>
        <SelectItem value="havuc">Havuç</SelectItem>
        <SelectItem value="biber">Biber</SelectItem>
      </SelectGroup>
    </SelectContent>
  )
}

function SelectSection() {
  return (
    <Section title="Seçim kutusu">
      <div className="grid max-w-md gap-3">
        {SIZES.map((size) => (
          <Select key={size} defaultValue={size === "md" ? "elma" : undefined}>
            <SelectTrigger size={size} aria-label={`Boyut ${size}`}>
              <SelectValue placeholder={`Bir seçenek seçin (${size})`} />
            </SelectTrigger>
            <SelectOptions />
          </Select>
        ))}
        <Select disabled>
          <SelectTrigger aria-label="Devre dışı">
            <SelectValue placeholder="Devre dışı" />
          </SelectTrigger>
          <SelectOptions />
        </Select>
        <Field>
          <Label>Şehir</Label>
          <Select>
            <SelectTrigger aria-invalid aria-label="Şehir">
              <SelectValue placeholder="Şehir seçin" />
            </SelectTrigger>
            <SelectOptions />
          </Select>
          <FieldDescription>Teslimat yapılacak şehri seçin.</FieldDescription>
          <FieldError>Lütfen bir şehir seçin.</FieldError>
        </Field>
      </div>
    </Section>
  )
}

function RadioSection() {
  return (
    <Section title="Radyo grubu">
      <RadioGroup defaultValue="b">
        {PLANS.map(([value, label]) => (
          <div key={value} className="flex items-center gap-3">
            <RadioGroupItem value={value} id={`radio-${value}`} />
            <Label htmlFor={`radio-${value}`}>{label}</Label>
          </div>
        ))}
        <div className="flex items-center gap-3">
          <RadioGroupItem value="d" id="radio-d" disabled />
          <Label htmlFor="radio-d">Devre dışı</Label>
        </div>
      </RadioGroup>
    </Section>
  )
}

function SliderSection() {
  const [volume, setVolume] = useState([40])
  return (
    <Section title="Kaydırıcı">
      <div className="grid max-w-md gap-6">
        <Field>
          <Label>Ses: {volume[0]}</Label>
          <Slider value={volume} onValueChange={setVolume} max={100} step={1} aria-label="Ses" />
        </Field>
        <Field>
          <Label>Fiyat aralığı</Label>
          <Slider defaultValue={[20, 70]} max={100} step={5} minStepsBetweenThumbs={1} />
        </Field>
        <Slider defaultValue={[50]} disabled aria-label="Devre dışı" />
      </div>
    </Section>
  )
}

function SwitchSection() {
  return (
    <Section title="Anahtar">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <Switch id="sw-1" defaultChecked />
          <Label htmlFor="sw-1">Bildirimler</Label>
        </div>
        <div className="flex items-center gap-3">
          <Switch id="sw-2" />
          <Label htmlFor="sw-2">Karanlık mod</Label>
        </div>
      </div>
    </Section>
  )
}

function BoldIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M4.5 3h4a2.5 2.5 0 010 5h-4zM4.5 8h4.5a2.5 2.5 0 010 5H4.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function ItalicIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M10 3H6.5M9.5 13H6M9 3l-2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function UnderlineIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M4.5 2.5v5a3.5 3.5 0 007 0v-5M3.5 14h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ToggleSection() {
  return (
    <Section title="Düğme (Toggle)">
      <div className="grid gap-4">
        {(["ghost", "outline"] as const).map((variant) => (
          <div key={variant} className="flex flex-wrap items-center gap-3">
            {SIZES.map((size) => (
              <Toggle key={size} variant={variant} size={size} aria-label={`${variant} ${size}`}>
                <BoldIcon />
                {size}
              </Toggle>
            ))}
            <Toggle variant={variant} defaultPressed>
              <ItalicIcon />
              Açık
            </Toggle>
            <Toggle variant={variant} disabled>
              Devre dışı
            </Toggle>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ToggleGroupSection() {
  return (
    <Section title="Düğme grubu">
      <div className="grid gap-4">
        <ToggleGroup type="multiple" variant="ghost" defaultValue={["bold"]} aria-label="Biçim">
          <ToggleGroupItem value="bold" aria-label="Kalın"><BoldIcon /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="İtalik"><ItalicIcon /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Altı çizili"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
        {SIZES.map((size) => (
          <ToggleGroup key={size} type="single" variant="outline" size={size} defaultValue="gun" aria-label={`Görünüm ${size}`}>
            <ToggleGroupItem value="gun">Günlük</ToggleGroupItem>
            <ToggleGroupItem value="hafta">Haftalık</ToggleGroupItem>
            <ToggleGroupItem value="ay">Aylık</ToggleGroupItem>
          </ToggleGroup>
        ))}
      </div>
    </Section>
  )
}

export function FormsShowcase() {
  return (
    <div className="space-y-10">
      <SelectSection />
      <RadioSection />
      <SliderSection />
      <SwitchSection />
      <ToggleSection />
      <ToggleGroupSection />
    </div>
  )
}

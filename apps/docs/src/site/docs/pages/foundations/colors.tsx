import { amber, blue, green, red, zinc } from "@/tokens"
import { darkTheme, lightTheme, type ThemeColors } from "@/tokens"
import { Callout, DocHeader, H2, InlineCode, P, Ramp, Swatch } from "../../kit"

const GROUPS: { title: string; keys: (keyof ThemeColors)[] }[] = [
  { title: "Yüzeyler", keys: ["background", "foreground", "surface", "surface-2", "surface-3", "muted", "border", "border-strong"] },
  { title: "Primary", keys: ["primary", "primary-hover", "primary-foreground", "primary-soft", "primary-soft-foreground"] },
  { title: "Success", keys: ["success", "success-foreground", "success-soft", "success-soft-foreground"] },
  { title: "Warning", keys: ["warning", "warning-foreground", "warning-soft", "warning-soft-foreground"] },
  { title: "Danger", keys: ["danger", "danger-hover", "danger-foreground", "danger-soft", "danger-soft-foreground"] },
  { title: "Diğer", keys: ["focus", "overlay", "thumb"] },
]

function ThemeColorsPanel({ label, colors }: { label: string; colors: ThemeColors }) {
  return (
    <div className="my-6">
      <h3 className="mb-4 text-lg font-semibold tracking-tight">{label}</h3>
      <div className="space-y-6">
        {GROUPS.map((group) => (
          <div key={group.title}>
            <h4 className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">{group.title}</h4>
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4">
              {group.keys.map((key) => <Swatch key={key} name={key} value={colors[key]} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Colors() {
  return (
    <>
      <DocHeader title="Renkler" description="İki katman: ham ölçekler ve anlam taşıyan semantic tokenlar. Bu sayfa doğrudan token dosyalarından çizilir." />
      <P>Bir renge tıklayınca değeri kopyalanır. Component'ler yalnızca semantic tokenları kullanır; Tailwind'de <InlineCode>bg-primary</InlineCode>, <InlineCode>text-muted</InlineCode> gibi yazılır.</P>

      <H2>Primitive ölçekler</H2>
      <P>Ham değerler. Doğrudan component'te kullanma; semantic katmana eşle.</P>
      <Ramp name="blue" scale={blue} />
      <Ramp name="zinc" scale={zinc} />
      <Ramp name="green" scale={green} />
      <Ramp name="amber" scale={amber} />
      <Ramp name="red" scale={red} />

      <H2>Semantic tokenlar</H2>
      <P>Anlamı taşıyan adlar. Aynı ad, temaya göre farklı bir değere çözülür.</P>
      <Callout tone="info">Yarı saydam değerler (border, overlay, soft) dama deseni üzerinde gösterilir.</Callout>
      <ThemeColorsPanel label="Açık tema" colors={lightTheme.color} />
      <ThemeColorsPanel label="Koyu tema" colors={darkTheme.color} />
    </>
  )
}

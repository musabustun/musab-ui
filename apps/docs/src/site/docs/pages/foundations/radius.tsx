import { radius } from "@/tokens"
import { CodeBlock, DocHeader, H2, InlineCode, P } from "../../kit"

const USAGE: Record<string, { cls: string; where: string }> = {
  none: { cls: "rounded-none", where: "Tam genişlik yüzeyler" },
  sm: { cls: "rounded-sm", where: "Checkbox, sekme tetikleyicisi, kbd" },
  md: { cls: "rounded-md", where: "Button, Input, Textarea" },
  lg: { cls: "rounded-lg", where: "Card, Table, kod blokları" },
  xl: { cls: "rounded-xl", where: "Dialog, Drawer" },
  full: { cls: "rounded-full", where: "Badge, Switch, Avatar" },
}

export default function Radius() {
  return (
    <>
      <DocHeader title="Radius" description="Köşeler yumuşak ama ölçülü. Büyük yüzey, büyük radius." />
      <div className="my-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {Object.entries(radius).map(([name, value]) => (
          <div key={name} className="rounded-lg border border-border bg-surface p-4">
            <div
              className="h-20 border border-border-strong bg-primary-soft"
              style={{ borderRadius: Math.min(value, 40) }}
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium"><InlineCode>{USAGE[name].cls}</InlineCode></p>
            <p className="font-mono text-xs text-muted">{value === 9999 ? "9999px" : `${value}px`}</p>
            <p className="mt-1 text-xs text-muted">{USAGE[name].where}</p>
          </div>
        ))}
      </div>

      <H2>İç içe yüzeyler</H2>
      <P>
        İç içe köşelerde dış radius, iç radius ile boşluğun toplamı olmalıdır. Kartın içindeki 12 piksellik bir düğme, 8 piksellik boşlukla 20 piksellik bir kartla uyumlu durur. Boşluk büyükse katmanları ayrı yüzeyler olarak düşün.
      </P>
      <CodeBlock lang="typescript" code={`import { radius } from "@/tokens"\n\nradius.md // 12`} />
    </>
  )
}

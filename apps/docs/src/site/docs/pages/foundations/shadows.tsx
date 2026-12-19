import { shadow } from "@/tokens"
import { cn } from "@/lib/cn"
import { CodeBlock, DocHeader, H2, InlineCode, P } from "../../kit"

const LEVELS = [
  { name: "sm", cls: "shadow-sm", use: "Aktif sekme, switch thumb" },
  { name: "md", cls: "shadow-md", use: "Card (varsayılan)" },
  { name: "lg", cls: "shadow-lg", use: "Dialog, popover, drawer" },
] as const

export default function Shadows() {
  return (
    <>
      <DocHeader title="Gölgeler" description="Geniş, düşük opaklıklı gölgeler ve çok ince bir kenarlık. Yüzeyler zıplamaz, süzülür." />
      <div className="my-8 grid gap-6 rounded-lg bg-surface-2 p-6 sm:grid-cols-3 sm:p-10">
        {LEVELS.map((l) => (
          <div key={l.name} className={cn("flex h-32 flex-col justify-end rounded-lg border border-border bg-surface p-4", l.cls)}>
            <p className="text-sm font-medium"><InlineCode>{l.cls}</InlineCode></p>
            <p className="text-xs text-muted">{l.use}</p>
          </div>
        ))}
      </div>
      <P>Gölgeler temaya göre değişir. Koyu temada son katman, kenarı belirginleştiren ince bir iç ışıktır.</P>

      <H2>Değerler</H2>
      {LEVELS.map((l) => (
        <div key={l.name}>
          <CodeBlock lang="css" filename={`${l.name} · açık`} code={shadow.light[l.name].split(", ").join(",\n")} />
          <div className="h-3" />
          <CodeBlock lang="css" filename={`${l.name} · koyu`} code={shadow.dark[l.name].split(", ").join(",\n")} />
          <div className="h-6" />
        </div>
      ))}
    </>
  )
}

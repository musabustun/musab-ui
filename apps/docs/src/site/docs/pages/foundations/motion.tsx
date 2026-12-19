import { useState } from "react"
import { motion } from "@/tokens"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/cn"
import { Callout, DocHeader, H2, InlineCode, P } from "../../kit"

const DURATIONS = [
  { name: "fast", ms: motion.duration.fast, cls: "duration-150", use: "Hover ve basılma" },
  { name: "base", ms: motion.duration.base, cls: "duration-200", use: "Katman açılışı" },
  { name: "slow", ms: motion.duration.slow, cls: "duration-[250ms]", use: "Büyük geçişler" },
] as const

const EASE = `cubic-bezier(${motion.easing.out.join(", ")})`

function Track({ ms, name, run }: { ms: number; name: string; run: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-20 shrink-0 font-mono text-xs text-muted">{name} · {ms}ms</span>
      <div className="relative h-10 flex-1 rounded-md bg-surface-2">
        <div
          aria-hidden="true"
          className={cn("absolute top-1 left-1 size-8 rounded-sm bg-primary transition-transform", run && "translate-x-20 sm:translate-x-64")}
          style={{ transitionDuration: `${ms}ms`, transitionTimingFunction: EASE }}
        />
      </div>
    </div>
  )
}

export default function Motion() {
  const [run, setRun] = useState(false)
  return (
    <>
      <DocHeader title="Hareket" description="Kısa ve yumuşak. Hareket bilgi verir, dikkat dağıtmaz." />

      <H2>Süreler</H2>
      <div className="my-6 space-y-5 rounded-lg border border-border bg-surface p-6">
        <div className="space-y-4">
          {DURATIONS.map((d) => <Track key={d.name} name={d.name} ms={d.ms} run={run} />)}
        </div>
        <Button variant="soft" size="sm" onClick={() => setRun((v) => !v)}>{run ? "Geri al" : "Oynat"}</Button>
      </div>
      <ul className="my-4 space-y-2 text-sm text-muted">
        {DURATIONS.map((d) => (
          <li key={d.name}><InlineCode>{d.cls}</InlineCode> · {d.ms} ms · {d.use}</li>
        ))}
      </ul>

      <H2>Easing</H2>
      <P>Çıkış eğrisi <InlineCode>{EASE}</InlineCode> olarak tanımlıdır, Tailwind'de <InlineCode>ease-out</InlineCode>. Giren öğeler hızlı başlar, yumuşak durur.</P>

      <H2>Basılma</H2>
      <P>Etkileşimli öğeler basılınca <InlineCode>{motion.pressScale}</InlineCode> ölçeğine küçülür. Sadece değişen özellikler geçiş yapar; <InlineCode>transition: all</InlineCode> kullanılmaz.</P>
      <div className="my-6 flex justify-center rounded-lg border border-border bg-surface p-10">
        <Button>Bas ve tut</Button>
      </div>

      <H2>Reduced motion</H2>
      <Callout tone="info" title="prefers-reduced-motion">
        Sistem hareketi azaltmaya ayarlıysa tüm geçişler ve animasyonlar neredeyse anında biter. Bunu elle yönetmen gerekmez; global CSS kuralı bunu sağlar.
      </Callout>
    </>
  )
}

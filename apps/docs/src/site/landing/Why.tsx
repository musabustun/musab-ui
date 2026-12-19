import { Link } from "react-router"
import { Button } from "@/components/ui/button"

const PRINCIPLES = [
  { title: "Sahiplenilen kod", body: "Component'ler dosya olarak projene kopyalanır. Bağımlılık kilidi yok, sürpriz güncelleme yok." },
  { title: "Yumuşak ve net", body: "Büyük radius, ince kenarlık, geniş ve hafif gölge. Sakin bir yüzey, net bir hiyerarşi." },
  { title: "Erişilebilir", body: "Radix üzerine kurulu. Görünür odak halkası, tam klavye desteği ve AA kontrast." },
  { title: "Web ve React Native tokenları", body: "Tokenlar düz TypeScript. Aynı değerler yarın mobilde de kullanılacak." },
]

export function Why() {
  return (
    <section aria-labelledby="why-title" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <div className="max-w-2xl">
        <h2 id="why-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Neden Musab UI</h2>
        <p className="mt-3 text-lg text-pretty text-muted">Az şey, iyi yapılmış. Dört ilke her kararı yönlendirir.</p>
      </div>
      <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {PRINCIPLES.map((p, i) => (
          <div key={p.title} className="border-t border-border pt-5">
            <dt className="flex items-baseline gap-3 text-lg font-semibold tracking-tight">
              <span className="font-mono text-xs font-normal text-muted tabular-nums">0{i + 1}</span>
              {p.title}
            </dt>
            <dd className="mt-2 max-w-md text-pretty leading-7 text-muted">{p.body}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-16 flex flex-col items-start gap-4 rounded-xl border border-border bg-surface-2 p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-semibold tracking-tight">Hazırsan kuruluma geç.</p>
          <p className="mt-1 text-muted">Beş adım, birkaç dakika.</p>
        </div>
        <Button asChild size="lg"><Link to="/docs/kurulum">Başla</Link></Button>
      </div>
    </section>
  )
}

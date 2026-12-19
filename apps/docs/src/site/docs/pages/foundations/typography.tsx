import { fontFamily, fontSize, fontWeight, lineHeight } from "@/tokens"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CodeBlock, DocHeader, H2, InlineCode, P } from "../../kit"

const SAMPLE = "Yumuşak, net, sade."
const weights = Object.entries(fontWeight)
const sizes = Object.entries(fontSize) as [keyof typeof fontSize, number][]

export default function Typography() {
  return (
    <>
      <DocHeader title="Tipografi" description="Geist gövde ve başlıklarda, Geist Mono kodda. Dört ağırlık, sekiz boyut." />

      <H2>Yazı tipleri</H2>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-xs text-muted">font-sans</p>
          <p className="mt-3 text-4xl font-semibold tracking-tight">Geist</p>
          <p className="mt-2 text-sm text-muted">Arayüz, başlık ve gövde metni.</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-xs text-muted">font-mono</p>
          <p className="mt-3 font-mono text-4xl font-medium tracking-tight">Geist Mono</p>
          <p className="mt-2 text-sm text-muted">Kod, token adları ve kısayollar.</p>
        </div>
      </div>
      <CodeBlock lang="typescript" code={`fontFamily.sans // ${fontFamily.sans}\nfontFamily.mono // ${fontFamily.mono}`} />

      <H2>Ağırlıklar</H2>
      <div className="my-6 divide-y divide-border rounded-lg border border-border bg-surface">
        {weights.map(([name, value]) => (
          <div key={name} className="flex items-baseline justify-between gap-4 px-5 py-4">
            <span className="text-2xl tracking-tight" style={{ fontWeight: value }}>{SAMPLE}</span>
            <span className="shrink-0 font-mono text-xs text-muted">{name} · {value}</span>
          </div>
        ))}
      </div>

      <H2>Boyut ölçeği</H2>
      <P>Satır yüksekliği boyuta bağlıdır. Başlıklarda <InlineCode>tracking-tight</InlineCode>, gövdede varsayılan aralık kullan.</P>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Token</TableHead>
            <TableHead>Boyut</TableHead>
            <TableHead>Satır</TableHead>
            <TableHead>Örnek</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sizes.map(([key, size]) => (
            <TableRow key={key}>
              <TableCell className="font-mono text-xs">{key}</TableCell>
              <TableCell className="font-mono text-xs text-muted">{size}px</TableCell>
              <TableCell className="font-mono text-xs text-muted">{lineHeight[key]}px</TableCell>
              <TableCell>
                <span className="block whitespace-nowrap font-medium tracking-tight" style={{ fontSize: size, lineHeight: `${lineHeight[key]}px` }}>{SAMPLE}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <H2>Ayrıntılar</H2>
      <P>Kısa başlıklarda <InlineCode>text-wrap: balance</InlineCode>, açıklamalarda <InlineCode>pretty</InlineCode> kullan. Güncellenen sayılarda <InlineCode>tabular-nums</InlineCode> ile kayma olmaz.</P>
    </>
  )
}

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"

const STATS = [
  { label: "Aktif kullanıcı", value: "12.480", delta: "+8,2%", tone: "success" },
  { label: "Dönüşüm", value: "3,4%", delta: "-0,6%", tone: "danger" },
] as const

export default function CardStats() {
  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
      {STATS.map((s) => (
        <Card key={s.label}>
          <CardHeader className="pb-2">
            <CardDescription>{s.label}</CardDescription>
          </CardHeader>
          <CardContent className="flex items-end justify-between">
            <p className="text-3xl font-semibold tracking-tight tabular-nums">{s.value}</p>
            <Badge variant={s.tone}>{s.delta}</Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

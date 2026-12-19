import { CircularProgress } from "@/components/ui/progress"

export default function ProgressCircular() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <CircularProgress size="sm" value={35} />
      <CircularProgress size="md" value={60} showValue />
      <CircularProgress size="lg" value={85} color="success" showValue />
      <CircularProgress size="lg" value={45} color="warning" showValue />
      <CircularProgress size="md" label="Yükleniyor" />
    </div>
  )
}

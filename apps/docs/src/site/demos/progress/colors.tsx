import { Progress } from "@/components/ui/progress"

export default function ProgressColors() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Progress value={64} label="Yükleme" showValue />
      <Progress value={100} color="success" label="Tamamlandı" showValue />
      <Progress value={72} color="warning" label="Depolama" showValue />
      <Progress value={91} color="danger" label="Kota" showValue />
    </div>
  )
}

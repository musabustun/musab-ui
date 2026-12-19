import { Progress } from "@/components/ui/progress"

export default function ProgressSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={40} size="sm" aria-label="Küçük" />
      <Progress value={55} size="md" aria-label="Orta" />
      <Progress value={70} size="lg" aria-label="Büyük" />
    </div>
  )
}

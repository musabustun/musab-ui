import { Progress } from "@/components/ui/progress"

export default function ProgressIndeterminate() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={null} label="Hazırlanıyor" aria-label="Hazırlanıyor" />
    </div>
  )
}

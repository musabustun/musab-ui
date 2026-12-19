import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"

export default function ProgressAnimated() {
  const [value, setValue] = useState(8)

  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 8 : Math.min(100, v + 12))), 900)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full max-w-sm">
      <Progress value={value} label="Dosya yükleniyor" showValue />
    </div>
  )
}

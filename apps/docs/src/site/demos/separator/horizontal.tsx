import { Separator } from "@/components/ui/separator"

export default function SeparatorHorizontal() {
  return (
    <div className="w-full max-w-sm">
      <h4 className="text-sm font-semibold">Musab UI</h4>
      <p className="text-sm text-muted">Yumuşak ve sade bileşenler.</p>
      <Separator className="my-4" />
      <p className="text-sm text-muted">Kodun sende, tasarım dili bir arada.</p>
    </div>
  )
}

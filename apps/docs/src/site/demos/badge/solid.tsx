import { Badge } from "@/components/ui/badge"

export default function BadgeSolid() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge appearance="solid" variant="primary">Primary</Badge>
      <Badge appearance="solid" variant="success">Success</Badge>
      <Badge appearance="solid" variant="warning">Warning</Badge>
      <Badge appearance="solid" variant="danger">Danger</Badge>
      <Badge appearance="solid" variant="neutral">Neutral</Badge>
    </div>
  )
}

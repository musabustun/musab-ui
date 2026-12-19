import { Button } from "@/components/ui/button"

export default function ButtonAsChild() {
  return (
    <Button asChild variant="outline">
      <a href="https://ui.musabustun.dev">Bir bağlantı gibi görünen düğme</a>
    </Button>
  )
}

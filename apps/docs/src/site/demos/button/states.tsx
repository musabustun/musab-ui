import { Button } from "@/components/ui/button"

export default function ButtonStates() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading>Kaydediliyor</Button>
      <Button variant="outline" loading>Yükleniyor</Button>
      <Button disabled>Devre dışı</Button>
    </div>
  )
}

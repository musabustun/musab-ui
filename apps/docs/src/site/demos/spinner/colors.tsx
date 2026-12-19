import { Spinner } from "@/components/ui/spinner"

export default function SpinnerColors() {
  return (
    <div className="flex items-center gap-6">
      <Spinner color="primary" label="Yükleniyor" />
      <span className="text-muted"><Spinner label="Kaydediliyor" /></span>
      <div className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
        <Spinner size="sm" label="Gönderiliyor" />
        Gönderiliyor
      </div>
    </div>
  )
}

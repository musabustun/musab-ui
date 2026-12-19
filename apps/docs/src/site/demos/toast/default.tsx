import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export default function ToastDefault() {
  return (
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => toast({ title: "Taslak kaydedildi", description: "Değişikliklerin güvende." })}>
          Varsayılan
        </Button>
        <Button variant="soft" onClick={() => toast({ variant: "success", title: "Gönderildi", description: "Mesajın iletildi." })}>
          Başarı
        </Button>
        <Button variant="soft" onClick={() => toast({ variant: "warning", title: "Depolama dolmak üzere", description: "%90 kullanıldı." })}>
          Uyarı
        </Button>
        <Button variant="danger-soft" onClick={() => toast({ variant: "danger", title: "Bağlantı koptu", description: "Tekrar denemelisin." })}>
          Hata
        </Button>
      </div>
  )
}

import { Button } from "@/components/ui/button"
import { dismissToast, toast } from "@/components/ui/toast"

// <Toaster /> is mounted once at the app root (src/App.tsx).
export default function ToastAction() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            variant: "danger",
            title: "Dosya silindi",
            description: "rapor.pdf çöp kutusuna taşındı.",
            action: { label: "Geri al", onClick: () => toast({ variant: "success", title: "Geri alındı" }) },
          })
        }
      >
        Eylemli
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          const id = toast({ title: "Yükleniyor...", duration: 60000 })
          setTimeout(() => dismissToast(id), 1500)
        }}
      >
        Kendisi kapansın
      </Button>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

export default function DialogDefault() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Hesabı sil</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Emin misin?</DialogTitle>
          <DialogDescription>Bu işlem geri alınamaz. Tüm verilerin kalıcı olarak silinir.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Vazgeç</Button></DialogClose>
          <Button variant="danger">Evet, sil</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

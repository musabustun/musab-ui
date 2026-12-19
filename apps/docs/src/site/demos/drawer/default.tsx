import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter,
  DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer"

export default function DrawerDefault() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Profili düzenle</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Profili düzenle</DrawerTitle>
          <DrawerDescription>Değişikliklerin hesabına uygulanır.</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-2">
          <Label htmlFor="drawer-name">Ad</Label>
          <Input id="drawer-name" defaultValue="Musab" />
        </div>
        <DrawerFooter>
          <DrawerClose asChild><Button variant="ghost">Vazgeç</Button></DrawerClose>
          <Button>Kaydet</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

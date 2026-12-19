import { Button } from "@/components/ui/button"
import {
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter,
  DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer"

const SIDES = ["top", "right", "bottom", "left"] as const

export default function DrawerSides() {
  return (
    <div className="flex flex-wrap gap-3">
      {SIDES.map((side) => (
        <Drawer key={side}>
          <DrawerTrigger asChild>
            <Button variant="soft">{side}</Button>
          </DrawerTrigger>
          <DrawerContent side={side}>
            <DrawerHeader>
              <DrawerTitle>Panel: {side}</DrawerTitle>
              <DrawerDescription>Bu panel {side} kenarından kayarak açılır.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild><Button variant="outline">Kapat</Button></DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  )
}

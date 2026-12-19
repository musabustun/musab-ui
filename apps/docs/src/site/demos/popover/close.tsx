import { Button } from "@/components/ui/button"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverClosable() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Bildirimleri kapat</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <p className="text-sm">Bu sohbetin bildirimleri sessize alınacak.</p>
        <div className="flex justify-end gap-2">
          <PopoverClose asChild>
            <Button size="sm" variant="ghost">Vazgeç</Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button size="sm">Sessize al</Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}

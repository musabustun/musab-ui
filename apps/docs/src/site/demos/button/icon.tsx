import { Button } from "@/components/ui/button"

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

export default function ButtonIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <PlusIcon />
        Yeni proje
      </Button>
      <Button variant="soft" size="icon" aria-label="Ekle">
        <PlusIcon />
      </Button>
    </div>
  )
}

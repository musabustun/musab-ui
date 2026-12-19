import { Kbd } from "@/components/ui/kbd"

export default function KbdShortcuts() {
  return (
    <div className="flex flex-col items-center gap-4 text-sm text-muted">
      <p className="flex items-center gap-1.5">
        Komut menüsü için <Kbd>⌘</Kbd> <Kbd>K</Kbd>
      </p>
      <p className="flex items-center gap-1.5">
        Kaydet <Kbd>Ctrl</Kbd>+<Kbd>S</Kbd>
      </p>
      <p className="flex items-center gap-1.5">
        Kapat <Kbd>Esc</Kbd>
      </p>
    </div>
  )
}

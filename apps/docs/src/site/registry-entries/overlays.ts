import type { RegistryEntry } from "../registry"

/** Phase-1 overlays entries. Owned by one agent at a time; merged into `registry`. */
export const overlaysEntries: readonly RegistryEntry[] = [
  { slug: "tooltip", title: "Tooltip", description: "Üzerine gelince beliren kısa ipucu.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/tooltip") },
  { slug: "popover", title: "Popover", description: "Tetikleyicinin yanında açılan küçük etkileşimli panel.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/popover") },
  { slug: "hover-card", title: "Hover Card", description: "Bağlantının üzerine gelince açılan zengin önizleme.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/hover-card") },
  { slug: "dropdown-menu", title: "Dropdown Menu", description: "Düğmeden açılan, klavyeyle gezilen eylem menüsü.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/dropdown-menu") },
  { slug: "context-menu", title: "Context Menu", description: "Sağ tıkla açılan bağlam menüsü.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/context-menu") },
  { slug: "drawer", title: "Drawer", description: "Ekranın bir kenarından kayarak açılan panel.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/drawer") },
  { slug: "toast", title: "Toast", description: "Köşede beliren, kendiliğinden kapanan bildirim.", category: "Katmanlar", status: "new", load: () => import("./../docs/components/toast") },
]

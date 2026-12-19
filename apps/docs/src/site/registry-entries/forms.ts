import type { RegistryEntry } from "../registry"

/** Phase-1 forms entries. Owned by one agent at a time; merged into `registry`. */
export const formsEntries: readonly RegistryEntry[] = [
  { slug: "select", title: "Select", description: "Açılır listeden tek seçim; klavye ve yazarak arama destekli.", category: "Formlar", status: "new", load: () => import("../docs/components/select") },
  { slug: "radio-group", title: "Radio Group", description: "Birbirini dışlayan seçenekler için yumuşak radyo düğmeleri.", category: "Formlar", status: "new", load: () => import("../docs/components/radio-group") },
  { slug: "slider", title: "Slider", description: "Sürükleyerek tek değer ya da aralık seçtiren kaydırıcı.", category: "Formlar", status: "new", load: () => import("../docs/components/slider") },
  { slug: "toggle", title: "Toggle", description: "Basılı ya da basılı değil: tek düğmelik açma kapama.", category: "Formlar", status: "new", load: () => import("../docs/components/toggle") },
  { slug: "toggle-group", title: "Toggle Group", description: "Tekli ya da çoklu seçim yapan düğme grubu.", category: "Formlar", status: "new", load: () => import("../docs/components/toggle-group") },
  { slug: "field", title: "Field", description: "Etiket, girdi, açıklama ve hata mesajını düzenli bir arada tutar.", category: "Formlar", status: "new", load: () => import("../docs/components/field") },
]

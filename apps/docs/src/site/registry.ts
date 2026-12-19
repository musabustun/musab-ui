import type { ComponentType } from "react"
import { displayEntries } from "./registry-entries/display"
import { formsEntries } from "./registry-entries/forms"
import { overlaysEntries } from "./registry-entries/overlays"

export const CATEGORIES = [
  "Başlangıç",
  "Temeller",
  "Formlar",
  "Katmanlar",
  "Gösterim",
  "Navigasyon",
  "Geri bildirim",
  "Veri",
  "AI & Sohbet",
  "Grafikler",
  "Ses",
  "Şablonlar",
] as const

export type Category = (typeof CATEGORIES)[number]

/** Categories that live under /docs. Every other category lives under /components. */
const DOC_CATEGORIES: readonly Category[] = ["Başlangıç", "Temeller"]

export interface RegistryEntry {
  /** URL segment(s) after the section prefix. "" is the section index (/docs). */
  slug: string
  title: string
  description: string
  category: Category
  status?: "new" | "beta"
  load: () => Promise<{ default: ComponentType }>
}

export type RegistrySection = "docs" | "components"

/**
 * Single source of truth. Sidebar, search, component index, routes and prev/next all derive from this list.
 * To add a page: see src/site/docs/README.md.
 */
export const registry: readonly RegistryEntry[] = [
  // Başlangıç
  { slug: "", title: "Giriş", description: "Musab UI nedir, nasıl çalışır ve neden bu şekilde tasarlandı.", category: "Başlangıç", load: () => import("./docs/pages/intro") },
  { slug: "kurulum", title: "Kurulum", description: "Vite ve Tailwind v4 ile projeni hazırla, tokenları ve ilk component'i kopyala.", category: "Başlangıç", load: () => import("./docs/pages/install") },
  { slug: "tema", title: "Tema", description: "Açık ve koyu tema, token'ları özelleştirme ve primary rengi tek yerden değiştirme.", category: "Başlangıç", load: () => import("./docs/pages/theming") },
  { slug: "react-native", title: "React Native", description: "Tokenlar düz TypeScript. Aynı dosyalar mobilde de kullanılacak.", category: "Başlangıç", status: "beta", load: () => import("./docs/pages/react-native") },

  // Temeller
  { slug: "temeller/renkler", title: "Renkler", description: "Primitive ölçekler ve tema başına semantic renk tokenları.", category: "Temeller", load: () => import("./docs/pages/foundations/colors") },
  { slug: "temeller/tipografi", title: "Tipografi", description: "Geist ve Geist Mono. Boyut, satır yüksekliği ve ağırlık ölçekleri.", category: "Temeller", load: () => import("./docs/pages/foundations/typography") },
  { slug: "temeller/radius", title: "Radius", description: "Yumuşak köşeler: 6, 12, 20, 24 ve tam yuvarlak.", category: "Temeller", load: () => import("./docs/pages/foundations/radius") },
  { slug: "temeller/golgeler", title: "Gölgeler", description: "Geniş, düşük opaklıklı gölgeler ve ince bir kenarlık.", category: "Temeller", load: () => import("./docs/pages/foundations/shadows") },
  { slug: "temeller/hareket", title: "Hareket", description: "Kısa ve yumuşak: süreler, easing ve reduced-motion.", category: "Temeller", load: () => import("./docs/pages/foundations/motion") },

  // Formlar
  { slug: "button", title: "Button", description: "Altı varyant, üç boyut ve yükleniyor durumu olan düğme.", category: "Formlar", load: () => import("./docs/components/button") },
  { slug: "input", title: "Input", description: "Dolgulu, yumuşak tek satırlık metin alanı.", category: "Formlar", load: () => import("./docs/components/input") },
  { slug: "textarea", title: "Textarea", description: "Input ile aynı görünümde çok satırlı metin alanı.", category: "Formlar", load: () => import("./docs/components/textarea") },
  { slug: "label", title: "Label", description: "Form alanlarını erişilebilir şekilde etiketler.", category: "Formlar", load: () => import("./docs/components/label") },
  { slug: "checkbox", title: "Checkbox", description: "İşaretli, boş ve belirsiz durumları olan onay kutusu.", category: "Formlar", load: () => import("./docs/components/checkbox") },
  { slug: "switch", title: "Switch", description: "Anında etki eden açma kapama düğmesi.", category: "Formlar", load: () => import("./docs/components/switch") },

  // Katmanlar
  { slug: "dialog", title: "Dialog", description: "Odağı hapseden, erişilebilir modal pencere.", category: "Katmanlar", load: () => import("./docs/components/dialog") },

  // Gösterim
  { slug: "card", title: "Card", description: "İçeriği gruplayan, yumuşak gölgeli yüzey.", category: "Gösterim", load: () => import("./docs/components/card") },
  { slug: "badge", title: "Badge", description: "Durum ve etiket göstermek için küçük hap.", category: "Gösterim", load: () => import("./docs/components/badge") },

  // Navigasyon
  { slug: "tabs", title: "Tabs", description: "Aynı bağlamdaki görünümler arasında geçiş.", category: "Navigasyon", load: () => import("./docs/components/tabs") },

  // Phase 1 fragments (one file per owner to avoid edit conflicts)
  ...formsEntries,
  ...overlaysEntries,
  ...displayEntries,
]

export function sectionOf(entry: RegistryEntry): RegistrySection {
  return DOC_CATEGORIES.includes(entry.category) ? "docs" : "components"
}

export function hrefOf(entry: RegistryEntry): string {
  const base = sectionOf(entry) === "docs" ? "/docs" : "/components"
  return entry.slug ? `${base}/${entry.slug}` : base
}

/** Entries with at least one page, grouped in CATEGORIES order. Empty categories are hidden. */
export function groupByCategory(entries: readonly RegistryEntry[] = registry) {
  return CATEGORIES.map((category) => ({
    category,
    items: entries.filter((e) => e.category === category),
  })).filter((g) => g.items.length > 0)
}

export function entriesOf(section: RegistrySection): RegistryEntry[] {
  const order = (e: RegistryEntry) => CATEGORIES.indexOf(e.category)
  return registry.filter((e) => sectionOf(e) === section).sort((a, b) => order(a) - order(b))
}

export function findByPath(pathname: string): RegistryEntry | undefined {
  const clean = pathname.replace(/\/+$/, "") || "/"
  return registry.find((e) => hrefOf(e) === clean)
}

export function siblings(entry: RegistryEntry) {
  const list = entriesOf(sectionOf(entry))
  const i = list.indexOf(entry)
  return { prev: list[i - 1], next: list[i + 1] }
}

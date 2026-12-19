import type { RegistryEntry } from "../registry"

/** Phase-1 display entries. Owned by one agent at a time; merged into `registry`. */
export const displayEntries: readonly RegistryEntry[] = [
  // Gösterim
  { slug: "avatar", title: "Avatar", description: "Görsel, baş harf yedeği ve üst üste binen grup.", category: "Gösterim", status: "new", load: () => import("../docs/components/avatar") },
  { slug: "accordion", title: "Accordion", description: "Başlıkla açılıp kapanan, klavye dostu içerik grubu.", category: "Gösterim", status: "new", load: () => import("../docs/components/accordion") },
  { slug: "collapsible", title: "Collapsible", description: "Tek bir alanı yumuşakça açıp kapatan sade bölüm.", category: "Gösterim", status: "new", load: () => import("../docs/components/collapsible") },
  { slug: "separator", title: "Separator", description: "İçeriği ince bir çizgiyle ayıran yatay veya dikey bölücü.", category: "Gösterim", status: "new", load: () => import("../docs/components/separator") },
  { slug: "table", title: "Table", description: "Veriyi okunaklı satırlarda gösteren, yumuşak köşeli tablo.", category: "Gösterim", status: "new", load: () => import("../docs/components/table") },
  { slug: "kbd", title: "Kbd", description: "Klavye kısayollarını gösteren küçük tuş etiketi.", category: "Gösterim", status: "new", load: () => import("../docs/components/kbd") },
  { slug: "scroll-area", title: "Scroll Area", description: "İnce, tema uyumlu kaydırma çubuklu alan.", category: "Gösterim", status: "new", load: () => import("../docs/components/scroll-area") },

  // Geri bildirim
  { slug: "progress", title: "Progress", description: "Çubuk ve dairesel ilerleme, belirsiz durum dahil.", category: "Geri bildirim", status: "new", load: () => import("../docs/components/progress") },
  { slug: "skeleton", title: "Skeleton", description: "İçerik yüklenirken yerini tutan yumuşak iskelet.", category: "Geri bildirim", status: "new", load: () => import("../docs/components/skeleton") },
  { slug: "spinner", title: "Spinner", description: "Kısa beklemeler için üç boyutlu dönen gösterge.", category: "Geri bildirim", status: "new", load: () => import("../docs/components/spinner") },
  { slug: "alert", title: "Alert", description: "Beş anlam rengi, soft ve kenarlıklı görünüm, kapatılabilir.", category: "Geri bildirim", status: "new", load: () => import("../docs/components/alert") },

  // Navigasyon
  { slug: "pagination", title: "Pagination", description: "Sayfa numaraları ve usePagination yardımcısı.", category: "Navigasyon", status: "new", load: () => import("../docs/components/pagination") },
  { slug: "breadcrumb", title: "Breadcrumb", description: "Bulunduğun yeri gösteren, kısaltılabilir yol izi.", category: "Navigasyon", status: "new", load: () => import("../docs/components/breadcrumb") },
]

import type { ReactNode } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { displayThumbnails } from "../thumbnails/display"
import { formsThumbnails } from "../thumbnails/forms"
import { overlaysThumbnails } from "../thumbnails/overlays"

/** Tiny, non-interactive live previews for the component index. Keyed by registry slug. */
export const thumbnails: Record<string, ReactNode> = {
  button: <div className="flex gap-2"><Button size="sm">Kaydet</Button><Button size="sm" variant="soft">Soft</Button></div>,
  input: <Input size="sm" placeholder="E-posta" className="w-40" tabIndex={-1} readOnly />,
  textarea: <Textarea placeholder="Mesaj…" className="h-16 min-h-0 w-40" tabIndex={-1} readOnly />,
  label: <span className="text-sm leading-none font-medium">Ad soyad</span>,
  checkbox: <div className="flex items-center gap-2 text-sm"><Checkbox defaultChecked tabIndex={-1} />Kabul ediyorum</div>,
  switch: <Switch defaultChecked tabIndex={-1} />,
  dialog: (
    <div className="w-44 rounded-xl border border-border bg-surface p-3 shadow-lg">
      <p className="text-xs font-semibold">Emin misin?</p>
      <p className="mt-1 text-[11px] text-muted">Bu işlem geri alınamaz.</p>
      <div className="mt-3 flex justify-end gap-1.5"><span className="h-5 w-10 rounded-sm bg-surface-2" /><span className="h-5 w-10 rounded-sm bg-danger" /></div>
    </div>
  ),
  card: (
    <div className="w-40 rounded-lg border border-border bg-surface p-3 shadow-md">
      <p className="text-xs font-semibold">Başlık</p>
      <div className="mt-2 h-1.5 w-full rounded-full bg-surface-3" />
      <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-surface-3" />
    </div>
  ),
  badge: <div className="flex gap-1.5"><Badge variant="success">Yayında</Badge><Badge variant="primary">Yeni</Badge></div>,
  tabs: (
    <Tabs defaultValue="a">
      <TabsList><TabsTrigger value="a" tabIndex={-1}>Hesap</TabsTrigger><TabsTrigger value="b" tabIndex={-1}>Güvenlik</TabsTrigger></TabsList>
    </Tabs>
  ),
  ...formsThumbnails,
  ...overlaysThumbnails,
  ...displayThumbnails,
}

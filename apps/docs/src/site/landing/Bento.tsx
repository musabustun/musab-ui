import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

function FormCard() {
  return (
    <Card className="md:col-span-3 md:row-span-2">
      <CardHeader>
        <CardTitle>Hesap oluştur</CardTitle>
        <CardDescription>Birkaç saniye sürer. Bilgilerini sonra değiştirebilirsin.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="bento-name">Ad soyad</Label>
          <Input id="bento-name" placeholder="Ada Lovelace" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bento-email">E-posta</Label>
          <Input id="bento-email" type="email" placeholder="ada@lovelace.dev" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bento-bio">Hakkında</Label>
          <Textarea id="bento-bio" placeholder="Kendinden kısaca bahset" />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="bento-terms" defaultChecked />
          <Label htmlFor="bento-terms">Koşulları kabul ediyorum</Label>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Vazgeç</Button>
        <Button>Devam et</Button>
      </CardFooter>
    </Card>
  )
}

function SettingsCard() {
  return (
    <Card className="md:col-span-3">
      <CardHeader>
        <CardTitle>Ayarlar</CardTitle>
        <CardDescription>Sekmeler ve anahtarlar.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="general">
          <TabsList>
            <TabsTrigger value="general">Genel</TabsTrigger>
            <TabsTrigger value="alerts">Bildirimler</TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="mt-2 space-y-4">
            <div className="flex items-center justify-between"><Label htmlFor="bento-autosave">Otomatik kaydet</Label><Switch id="bento-autosave" defaultChecked /></div>
            <div className="flex items-center justify-between"><Label htmlFor="bento-compact">Kompakt görünüm</Label><Switch id="bento-compact" /></div>
          </TabsContent>
          <TabsContent value="alerts" className="mt-2 space-y-4">
            <div className="flex items-center justify-between"><Label htmlFor="bento-mail">E-posta bildirimleri</Label><Switch id="bento-mail" defaultChecked /></div>
            <div className="flex items-center justify-between"><Label htmlFor="bento-push">Push bildirimleri</Label><Switch id="bento-push" /></div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function TeamCard() {
  return (
    <Card className="md:col-span-3">
      <CardHeader>
        <CardTitle>Takım</CardTitle>
        <CardDescription>Avatar'lar ve rozetler.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <AvatarGroup max={4}>
          {["AL", "GH", "KJ", "MH", "TB", "DR"].map((initials) => (
            <Avatar key={initials}><AvatarFallback>{initials}</AvatarFallback></Avatar>
          ))}
        </AvatarGroup>
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">Tasarım</Badge>
          <Badge variant="success">Yayında</Badge>
          <Badge variant="warning">İncelemede</Badge>
          <Badge variant="danger">Engelli</Badge>
          <Badge>Taslak</Badge>
        </div>
      </CardContent>
    </Card>
  )
}

const ROWS = [
  { name: "Button", status: "Hazır", tone: "success", size: "2,1 KB" },
  { name: "Dialog", status: "Hazır", tone: "success", size: "3,4 KB" },
  { name: "Tabs", status: "Hazır", tone: "success", size: "1,8 KB" },
  { name: "Chart", status: "Planda", tone: "neutral", size: "—" },
] as const

function TableCard() {
  return (
    <Card className="md:col-span-4">
      <CardHeader>
        <CardTitle>Kütüphane</CardTitle>
        <CardDescription>Tablo ile durum özeti.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Component</TableHead>
              <TableHead>Durum</TableHead>
              <TableHead className="text-right">Boyut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell><Badge variant={r.tone}>{r.status}</Badge></TableCell>
                <TableCell className="text-right text-muted tabular-nums">{r.size}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function DialogCard() {
  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Pencere</CardTitle>
        <CardDescription>Odağı yöneten modal.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Dialog>
          <DialogTrigger asChild><Button>Pencereyi aç</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Değişiklikleri kaydet?</DialogTitle>
              <DialogDescription>Kaydetmezsen yaptığın değişiklikler kaybolur.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild><Button variant="ghost">Vazgeç</Button></DialogClose>
              <DialogClose asChild><Button>Kaydet</Button></DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button variant="soft">Soft</Button>
        <Button variant="outline" loading>Yükleniyor</Button>
      </CardContent>
    </Card>
  )
}

export function Bento() {
  return (
    <section aria-labelledby="bento-title" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <h2 id="bento-title" className="sr-only">Component'ler bir arada</h2>
      <div className="grid gap-4 md:grid-cols-6 md:gap-5">
        <FormCard />
        <SettingsCard />
        <TeamCard />
        <TableCard />
        <DialogCard />
      </div>
    </section>
  )
}

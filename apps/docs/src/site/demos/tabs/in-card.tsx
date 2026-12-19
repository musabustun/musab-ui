import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsInCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Ayarlar</CardTitle>
        <CardDescription>Tercihlerini düzenle.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="general">
          <TabsList>
            <TabsTrigger value="general">Genel</TabsTrigger>
            <TabsTrigger value="alerts">Bildirimler</TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="flex items-center justify-between pt-2">
            <Label htmlFor="autosave-tab">Otomatik kaydet</Label>
            <Switch id="autosave-tab" defaultChecked />
          </TabsContent>
          <TabsContent value="alerts" className="flex items-center justify-between pt-2">
            <Label htmlFor="mail-tab">E-posta bildirimleri</Label>
            <Switch id="mail-tab" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

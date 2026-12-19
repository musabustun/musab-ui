import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDefault() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="account">Hesap</TabsTrigger>
        <TabsTrigger value="security">Güvenlik</TabsTrigger>
        <TabsTrigger value="billing" disabled>Fatura</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted">
        Profil bilgilerini ve görünür adını buradan yönetirsin.
      </TabsContent>
      <TabsContent value="security" className="text-sm text-muted">
        Parolanı değiştir ve iki adımlı doğrulamayı aç.
      </TabsContent>
    </Tabs>
  )
}

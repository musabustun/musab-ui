import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function CardDefault() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Takımı davet et</CardTitle>
        <CardDescription>Arkadaşlarını ekle, birlikte çalışın.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted">
        Davet edilen kişiler e-posta ile bir bağlantı alır. Bağlantı yedi gün geçerlidir.
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Vazgeç</Button>
        <Button>Davet gönder</Button>
      </CardFooter>
    </Card>
  )
}

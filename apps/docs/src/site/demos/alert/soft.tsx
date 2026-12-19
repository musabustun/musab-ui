import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertSoft() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert variant="primary">
        <AlertTitle>Bilgi</AlertTitle>
        <AlertDescription>Yeni sürüm yayınlandı.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Kaydedildi</AlertTitle>
        <AlertDescription>Değişikliklerin güvende.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Dikkat</AlertTitle>
        <AlertDescription>Depolama alanın dolmak üzere.</AlertDescription>
      </Alert>
      <Alert variant="danger">
        <AlertTitle>Hata</AlertTitle>
        <AlertDescription>Ödeme işlemi tamamlanamadı.</AlertDescription>
      </Alert>
      <Alert variant="neutral">
        <AlertTitle>Not</AlertTitle>
        <AlertDescription>Bu ayar yalnızca bu cihazı etkiler.</AlertDescription>
      </Alert>
    </div>
  )
}

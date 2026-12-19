import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertBordered() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert appearance="bordered" variant="primary">
        <AlertTitle>Bilgi</AlertTitle>
        <AlertDescription>Yeni sürüm yayınlandı.</AlertDescription>
      </Alert>
      <Alert appearance="bordered" variant="success">
        <AlertTitle>Kaydedildi</AlertTitle>
        <AlertDescription>Değişikliklerin güvende.</AlertDescription>
      </Alert>
      <Alert appearance="bordered" variant="warning">
        <AlertTitle>Dikkat</AlertTitle>
        <AlertDescription>Depolama alanın dolmak üzere.</AlertDescription>
      </Alert>
      <Alert appearance="bordered" variant="danger">
        <AlertTitle>Hata</AlertTitle>
        <AlertDescription>Ödeme işlemi tamamlanamadı.</AlertDescription>
      </Alert>
    </div>
  )
}

import { useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertClosable() {
  const [visible, setVisible] = useState(true)
  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-3">
      {visible ? (
        <Alert variant="warning" onClose={() => setVisible(false)}>
          <AlertTitle>Oturumun dolmak üzere</AlertTitle>
          <AlertDescription>5 dakika içinde yeniden giriş yapman gerekecek.</AlertDescription>
        </Alert>
      ) : (
        <Button variant="soft" size="sm" onClick={() => setVisible(true)}>Uyarıyı geri getir</Button>
      )}
    </div>
  )
}

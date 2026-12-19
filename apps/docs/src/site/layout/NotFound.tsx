import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main id="content" className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance">Bu sayfa bulunamadı</h1>
      <p className="mt-3 text-pretty text-muted">Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.</p>
      <div className="mt-8 flex gap-3">
        <Button asChild><Link to="/">Ana sayfa</Link></Button>
        <Button asChild variant="outline"><Link to="/components">Component'ler</Link></Button>
      </div>
    </main>
  )
}

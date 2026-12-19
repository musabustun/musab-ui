import { Suspense } from "react"
import { BrowserRouter } from "react-router"
import { SiteRoutes } from "@/site/routes"
import { PageSkeleton } from "@/site/layout/PageSkeleton"
import { Toaster } from "@/components/ui/toast"

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="mx-auto max-w-3xl p-10"><PageSkeleton /></div>}>
        <SiteRoutes />
      </Suspense>
      <Toaster />
    </BrowserRouter>
  )
}

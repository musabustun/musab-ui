import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"
import { Footer } from "./Footer"
import { Header } from "./Header"

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function SiteLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <ScrollToTop />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"
import { SITE_NAME, SITE_URL } from "../config"
import { findByPath } from "../registry"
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

const HOME_DESCRIPTION =
  "Sahiplendiğin kodla gelen, Radix üzerine kurulu, yumuşak ve erişilebilir React component kütüphanesi. Açık ve koyu tema, Tailwind v4, Web + React Native tokenları."

function setMeta(selector: string, attr: "content" | "href", value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/** Keeps description, canonical and OG tags in step with the route (title is set by the page layouts). */
function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const clean = pathname.replace(/\/+$/, "") || "/"
    const entry = findByPath(clean)
    const description = entry?.description ?? (clean === "/components" ? "Musab UI component kütüphanesinin tamamı." : HOME_DESCRIPTION)
    const url = `${SITE_URL}${clean === "/" ? "/" : clean}`
    setMeta('meta[name="description"]', "content", description)
    setMeta('link[rel="canonical"]', "href", url)
    setMeta('meta[property="og:url"]', "content", url)
    setMeta('meta[property="og:description"]', "content", description)
    setMeta('meta[name="twitter:description"]', "content", description)
    queueMicrotask(() => {
      setMeta('meta[property="og:title"]', "content", document.title || SITE_NAME)
      setMeta('meta[name="twitter:title"]', "content", document.title || SITE_NAME)
    })
  }, [pathname])
  return null
}

export function SiteLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <ScrollToTop />
      <RouteMeta />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

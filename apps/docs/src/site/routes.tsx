import { lazy, type ComponentType } from "react"
import { Route, Routes } from "react-router"
import { DocsLayout } from "./layout/DocsLayout"
import { SiteLayout } from "./layout/SiteLayout"
import { hrefOf, registry } from "./registry"

const Landing = lazy(() => import("./landing/Landing"))
const ComponentsIndex = lazy(() => import("./docs/pages/components-index"))
const NotFound = lazy(() => import("./layout/NotFound"))

// One lazy component per registry entry, created once at module load.
const pages: [string, ComponentType][] = registry.map((entry) => [hrefOf(entry), lazy(entry.load)])

export function SiteRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Landing />} />
        <Route element={<DocsLayout />}>
          {pages.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
          <Route path="/components" element={<ComponentsIndex />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

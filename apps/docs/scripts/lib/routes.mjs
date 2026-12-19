// Derives the public route list from the registry source files (no TS runtime needed).
import { readFileSync, readdirSync, existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
export const docsRoot = resolve(here, "../..")
export const SITE_URL = "https://ui.musabustun.dev"
export const SITE_NAME = "Musab UI"
export const GITHUB_URL = "https://github.com/musabustun/musab-ui"
export const TAGLINE = "Yumuşak, net, sade React component'leri"
export const SITE_DESCRIPTION =
  "Sahiplendiğin kodla gelen, Radix üzerine kurulu, yumuşak ve erişilebilir React component kütüphanesi. Açık ve koyu tema, Tailwind v4, Web + React Native tokenları."

const DOC_CATEGORIES = ["Başlangıç", "Temeller"]
const str = '"((?:[^"\\\\]|\\\\.)*)"'
const entryRe = new RegExp(
  `\\{\\s*slug:\\s*${str},\\s*title:\\s*${str},\\s*description:\\s*${str},\\s*category:\\s*${str}`,
  "g",
)
const files = ["src/site/registry.ts", "src/site/registry-entries/display.ts", "src/site/registry-entries/forms.ts", "src/site/registry-entries/overlays.ts"]

function parseEntries() {
  const out = []
  for (const f of files) {
    const src = readFileSync(resolve(docsRoot, f), "utf8")
    for (const m of src.matchAll(entryRe)) {
      const [, slug, title, description, category] = m.map((v, i) => (i ? JSON.parse(`"${v}"`) : v))
      const section = DOC_CATEGORIES.includes(category) ? "docs" : "components"
      const base = section === "docs" ? "/docs" : "/components"
      out.push({ slug, title, description, category, section, path: slug ? `${base}/${slug}` : base })
    }
  }
  return out
}

export function getRoutes() {
  const entries = parseEntries()
  const pages = [
    { path: "/", title: SITE_NAME, description: SITE_DESCRIPTION, kind: "home" },
    { path: "/components", title: "Component'ler", description: "Musab UI component kütüphanesinin tamamı: formlar, katmanlar, gösterim, navigasyon ve daha fazlası.", kind: "index" },
    ...entries.map((e) => ({ ...e, kind: e.section === "docs" ? "doc" : "component" })),
  ]
  const seen = new Set()
  return pages.filter((p) => (seen.has(p.path) ? false : seen.add(p.path)))
}

export function demoSource(slug) {
  const dir = resolve(docsRoot, "src/site/demos", slug)
  if (!existsSync(dir)) return null
  const list = readdirSync(dir).filter((f) => f.endsWith(".tsx")).sort()
  if (!list.length) return null
  const first = list.includes("default.tsx") ? "default.tsx" : list[0]
  return readFileSync(resolve(dir, first), "utf8").trim()
}

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

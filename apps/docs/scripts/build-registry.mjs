#!/usr/bin/env node
// Builds a shadcn-compatible registry from packages/ui/src.
//
//   node scripts/build-registry.mjs
//
// Env:
//   REGISTRY_BASE_URL  origin used for registryDependencies (default https://ui.musabustun.dev)
//   REGISTRY_OUT       output directory (default apps/docs/public/r)
//
// Output: <out>/<name>.json per item plus <out>/registry.json (index without file contents).
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const uiSrc = resolve(here, "../../../packages/ui/src")
const tokensCss = resolve(here, "../../../packages/tokens/dist/tokens.css")
const out = resolve(process.env.REGISTRY_OUT ?? resolve(here, "../public/r"))
const base = (process.env.REGISTRY_BASE_URL ?? "https://ui.musabustun.dev").replace(/\/$/, "")

const SCHEMA_ITEM = "https://ui.shadcn.com/schema/registry-item.json"
const SCHEMA_REGISTRY = "https://ui.shadcn.com/schema/registry.json"
const THEME = "musab-theme"
const NPM_IGNORE = new Set(["react", "react-dom"])

const url = (name) => `${base}/r/${name}.json`
const titleCase = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")

// ---------- tiny CSS -> shadcn `css` object parser ----------
function parseCss(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "")
  let i = 0
  function declaration(result, text) {
    const decl = text.trim()
    if (!decl || decl.startsWith("@import") || decl.startsWith("@source")) return
    const idx = decl.indexOf(":")
    result[decl.slice(0, idx).trim()] = decl.slice(idx + 1).trim()
  }
  function block() {
    const result = {}
    let buf = ""
    while (i < css.length) {
      const ch = css[i++]
      if (ch === "{") {
        result[buf.trim().replace(/\s+/g, " ")] = block()
        buf = ""
      } else if (ch === "}") {
        declaration(result, buf) // last declaration may omit its semicolon
        return result
      } else if (ch === ";") {
        declaration(result, buf)
        buf = ""
      } else buf += ch
    }
    return result
  }
  return block()
}

// The CLI cannot merge declarations into an existing `@theme inline` block through `css`,
// but `cssVars.theme` replaces matching keys in place, which is what we need to override
// shadcn's `--color-primary`, `--radius-md`, ... mappings.
function withFontsource(root) {
  return {
    ...root,
    "--ds-font-sans": `'Geist Variable', ${root["--ds-font-sans"]}`,
    "--ds-font-mono": `'Geist Mono Variable', ${root["--ds-font-mono"]}`,
  }
}

function buildTheme() {
  const tokens = parseCss(readFileSync(tokensCss, "utf8"))
  const theme = parseCss(readFileSync(resolve(uiSrc, "styles/theme.css"), "utf8"))
  const motion = parseCss(readFileSync(resolve(uiSrc, "styles/motion.css"), "utf8"))
  const mapping = theme["@theme inline"]
  return {
    cssVars: {
      theme: Object.fromEntries(Object.entries(mapping).map(([k, v]) => [k.replace(/^--/, ""), v])),
    },
    css: {
      // Geist from npm (works under Vite/Next/etc.); a remote @import url() would be dropped
      // by Tailwind because it must precede the inlined @font-face rules.
      '@import "@fontsource-variable/geist"': {},
      '@import "@fontsource-variable/geist-mono"': {},
      ":root": withFontsource(tokens[":root"]),
      // `.dark` keeps shadcn's own components in step with our dark tokens.
      '[data-theme="dark"], .dark': tokens['[data-theme="dark"]'],
      // The CLI would move top-level @keyframes into `@theme inline`, where Tailwind drops
      // them unless a theme variable uses them. Under `@layer base` they stay plain CSS.
      "@layer base": Object.fromEntries(Object.entries(motion).filter(([k]) => k.startsWith("@keyframes"))),
      ...Object.fromEntries(Object.entries(motion).filter(([k]) => !k.startsWith("@keyframes"))),
      "@media (prefers-reduced-motion: reduce)": {
        ...theme["@media (prefers-reduced-motion: reduce)"],
        ...motion["@media (prefers-reduced-motion: reduce)"],
      },
    },
  }
}

// ---------- components ----------
const componentDir = resolve(uiSrc, "components")
const slugs = readdirSync(componentDir)
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => f.replace(/\.tsx$/, ""))
  .sort()
const itemName = (slug) => slug.replace(/^_/, "")

function transform(source) {
  const siblings = new Set()
  const npm = new Set()
  const content = source.replace(/(from\s+)(["'])([^"']+)\2/g, (m, pre, q, spec) => {
    if (spec === "../lib/cn") return `${pre}${q}@/lib/utils${q}`
    if (spec.startsWith("./")) {
      const name = itemName(spec.slice(2))
      siblings.add(name)
      return `${pre}${q}@/components/ui/${name}${q}`
    }
    if (!spec.startsWith(".")) {
      const parts = spec.split("/")
      const pkg = spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
      if (!NPM_IGNORE.has(pkg)) npm.add(pkg)
    }
    return m
  })
  if (source.includes("../lib/cn")) {
    npm.add("clsx")
    npm.add("tailwind-merge")
  }
  return { content, siblings: [...siblings].sort(), npm: [...npm].sort() }
}

const items = []

items.push({
  $schema: SCHEMA_ITEM,
  name: THEME,
  type: "registry:theme",
  title: "Musab UI Theme",
  description:
    "Musab UI design tokens (--ds-* variables, light and dark), Tailwind mapping, Geist font (fontsource) and motion keyframes. Overrides shadcn's default color, radius, shadow and font names.",
  dependencies: ["@fontsource-variable/geist", "@fontsource-variable/geist-mono"],
  ...buildTheme(),
})

items.push({
  $schema: SCHEMA_ITEM,
  name: "utils",
  type: "registry:lib",
  title: "Utils",
  description: "The cn() class merge helper (clsx + tailwind-merge). Already present after shadcn init.",
  dependencies: ["clsx", "tailwind-merge"],
  files: [
    {
      path: "lib/utils.ts",
      type: "registry:lib",
      content: readFileSync(resolve(uiSrc, "lib/cn.ts"), "utf8"),
    },
  ],
})

for (const slug of slugs) {
  const name = itemName(slug)
  const { content, siblings, npm } = transform(readFileSync(resolve(componentDir, `${slug}.tsx`), "utf8"))
  items.push({
    $schema: SCHEMA_ITEM,
    name,
    type: "registry:ui",
    title: titleCase(name),
    description: name === "overlay-motion" ? "Shared enter/exit motion for Musab UI overlays." : `Musab UI ${titleCase(name)} component.`,
    dependencies: npm,
    registryDependencies: [THEME, ...siblings].map(url),
    files: [{ path: `components/ui/${name}.tsx`, type: "registry:ui", content }],
  })
}

// ---------- write ----------
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
for (const item of items) writeFileSync(resolve(out, `${item.name}.json`), JSON.stringify(item, null, 2) + "\n")

const index = {
  $schema: SCHEMA_REGISTRY,
  name: "musab-ui",
  homepage: base,
  items: items.map(({ files, css, cssVars, ...rest }) => {
    const { $schema, ...meta } = rest
    return meta
  }),
}
writeFileSync(resolve(out, "registry.json"), JSON.stringify(index, null, 2) + "\n")
console.log(`registry: ${items.length} items -> ${out} (base ${base})`)

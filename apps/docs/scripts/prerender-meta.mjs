#!/usr/bin/env node
// Post-build (after `vite build`): per-route static HTML with SEO/OG meta + JSON-LD,
// sitemap.xml, robots.txt, llms.txt and llms-full.txt. React's createRoot replaces #root on load.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { resolve } from "node:path"
import { docsRoot, getRoutes, demoSource, esc, SITE_URL, SITE_NAME, GITHUB_URL, TAGLINE, SITE_DESCRIPTION } from "./lib/routes.mjs"

const dist = resolve(docsRoot, "dist")
const template = readFileSync(resolve(dist, "index.html"), "utf8")
const routes = getRoutes()
const today = new Date().toISOString().slice(0, 10)
const abs = (p) => (p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`)
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`
const cliCmd = (slug) => `npx shadcn@latest add ${SITE_URL}/r/${slug}.json`

const NPM = "https://www.npmjs.com/package/@musabustun/ui"
const library = {
  "@type": "SoftwareSourceCode",
  "@id": `${SITE_URL}/#library`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  codeRepository: GITHUB_URL,
  programmingLanguage: "TypeScript",
  runtimePlatform: "React",
  license: "https://opensource.org/licenses/MIT",
  sameAs: [GITHUB_URL, NPM],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
}
const website = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/`, inLanguage: "tr", description: SITE_DESCRIPTION }

function structuredData(r) {
  if (r.kind === "home") {
    return [{ "@context": "https://schema.org", "@graph": [website, { ...library, "@type": ["SoftwareSourceCode", "SoftwareApplication"], applicationCategory: "DeveloperApplication", operatingSystem: "Web" }] }]
  }
  const crumbs = [{ name: SITE_NAME, path: "/" }]
  if (r.kind === "index") crumbs.push({ name: "Component'ler", path: "/components" })
  else {
    crumbs.push(r.section === "docs" ? { name: "Dokümantasyon", path: "/docs" } : { name: "Component'ler", path: "/components" })
    if (r.slug) crumbs.push({ name: r.title, path: r.path })
  }
  const url = abs(r.path)
  const title = r.kind === "index" ? "Component'ler" : r.title
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: `${title} — ${SITE_NAME}`,
      description: r.description,
      url,
      mainEntityOfPage: url,
      inLanguage: "tr",
      dateModified: today,
      isPartOf: { "@id": `${SITE_URL}/#website`, "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      about: { "@id": `${SITE_URL}/#library` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
    },
  ]
}

function nav() {
  const link = (r) => `<li><a href="${r.path}">${esc(r.kind === "index" ? "Component'ler" : r.title)}</a></li>`
  const docs = routes.filter((r) => r.kind === "doc")
  const comps = routes.filter((r) => r.kind === "component")
  return `<nav aria-label="Site"><h2>Dokümantasyon</h2><ul>${docs.map(link).join("")}</ul><h2>Component'ler</h2><ul><li><a href="/components">Tüm component'ler</a></li>${comps.map(link).join("")}</ul></nav>`
}

function body(r) {
  const title = r.kind === "home" ? `${SITE_NAME} — ${TAGLINE}` : r.kind === "index" ? "Component'ler" : r.title
  let html = `<main><h1>${esc(title)}</h1><p>${esc(r.description)}</p>`
  if (r.kind === "home") {
    html += `<p><code>npm i @musabustun/ui</code></p><p><a href="/docs/kurulum">Kurulum</a> · <a href="/components">Component'ler</a> · <a href="${GITHUB_URL}">GitHub</a></p>`
  }
  if (r.kind === "component") {
    html += `<h2>Kurulum</h2><pre><code>npm i @musabustun/ui</code></pre>`
    html += `<pre><code>import { ${esc(r.title.replace(/\s+/g, ""))} } from "@musabustun/ui/${esc(r.slug)}"</code></pre>`
    html += `<pre><code>${esc(cliCmd(r.slug))}</code></pre>`
  }
  return `${html}</main>${nav()}`
}

function setMeta(html, r) {
  const url = abs(r.path)
  const title = r.kind === "home" ? `${SITE_NAME} — ${TAGLINE}` : `${r.kind === "index" ? "Component'ler" : r.title} — ${SITE_NAME}`
  const desc = esc(r.description)
  const t = esc(title)
  const rep = (re, val) => {
    if (!re.test(html)) throw new Error(`template missing ${re} for ${r.path}`)
    html = html.replace(re, () => val)
  }
  rep(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
  rep(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${desc}" />`)
  rep(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  rep(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`)
  rep(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${desc}" />`)
  rep(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  rep(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${t}" />`)
  rep(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`)
  rep(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${desc}" />`)
  rep(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${t}" />`)
  rep(/<\/head>/, `    ${structuredData(r).map(jsonLd).join("\n    ")}\n  </head>`)
  rep(/<div id="root"><\/div>/, `<div id="root">${body(r)}</div>`)
  return html
}

for (const r of routes) {
  const html = setMeta(template, r)
  if (r.path === "/") writeFileSync(resolve(dist, "index.html"), html)
  else {
    const dir = resolve(dist, r.path.slice(1))
    mkdirSync(dir, { recursive: true })
    writeFileSync(resolve(dir, "index.html"), html)
  }
}

// ---- sitemap + robots ----
const prio = (r) => (r.path === "/" ? "1.0" : r.kind === "index" || r.path === "/docs" ? "0.9" : "0.7")
writeFileSync(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${abs(r.path)}</loc><lastmod>${today}</lastmod><priority>${prio(r)}</priority></url>`)
    .join("\n")}\n</urlset>\n`,
)
const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "CCBot", "Applebot-Extended"]
writeFileSync(
  resolve(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

// ---- llms.txt / llms-full.txt ----
const line = (r) => `- [${r.title}](${abs(r.path)}): ${r.description}`
const docs = routes.filter((r) => r.kind === "doc")
const comps = routes.filter((r) => r.kind === "component")
const categories = [...new Set(comps.map((c) => c.category))]
writeFileSync(
  resolve(dist, "llms.txt"),
  `# ${SITE_NAME}

> Musab UI is a soft, clean, minimal React component library built on Radix UI and Tailwind CSS v4, with light and dark themes and design tokens shared between Web and React Native. The code is yours: install from npm or copy components into your project with the shadcn CLI. Docs are in Turkish. (Musab UI: Radix üzerine kurulu, yumuşak ve erişilebilir React component kütüphanesi.)

Install: \`npm i @musabustun/ui\` or \`npx shadcn@latest add ${SITE_URL}/r/<component>.json\`. Import: \`import { Button } from "@musabustun/ui/button"\`.

## Docs

${docs.map(line).join("\n")}

## Components

${categories.map((c) => `### ${c}\n\n${comps.filter((x) => x.category === c).map(line).join("\n")}`).join("\n\n")}

## Packages

- [@musabustun/ui](${NPM}): React components (npm).
- [@musabustun/tokens](https://www.npmjs.com/package/@musabustun/tokens): Design tokens as plain TypeScript and CSS, usable on Web and React Native.
- [shadcn registry](${SITE_URL}/r/registry.json): shadcn-compatible registry index; each component at ${SITE_URL}/r/<component>.json.

## Optional

- [Full documentation for LLMs](${SITE_URL}/llms-full.txt): every component with install commands and a usage example.
- [Storybook](${SITE_URL}/storybook/): interactive component playground.
- [GitHub](${GITHUB_URL}): source code, MIT license.
`,
)

let full = `# ${SITE_NAME} — full documentation\n\n> ${SITE_DESCRIPTION}\n\nSite: ${SITE_URL}/ · Source: ${GITHUB_URL} · License: MIT\n\nInstall: \`npm i @musabustun/ui\`\n\n`
for (const d of docs) full += `## ${d.title}\n\nURL: ${abs(d.path)}\n\n${d.description}\n\n`
full += `# Components\n\n`
for (const c of comps) {
  const demo = demoSource(c.slug)
  full += `## ${c.title}\n\nURL: ${abs(c.path)}\nCategory: ${c.category}\n\n${c.description}\n\n`
  full += "```bash\nnpm i @musabustun/ui\n" + cliCmd(c.slug) + "\n```\n\n"
  full += "```tsx\n" + (demo ?? `import { ${c.title.replace(/\s+/g, "")} } from "@musabustun/ui/${c.slug}"`) + "\n```\n\n"
}
writeFileSync(resolve(dist, "llms-full.txt"), full)
console.log(`prerender-meta: ${routes.length} routes, sitemap, robots, llms.txt, llms-full.txt (${(full.length / 1024).toFixed(0)} KB)`)

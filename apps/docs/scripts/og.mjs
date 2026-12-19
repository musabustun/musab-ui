#!/usr/bin/env node
// Renders dist/og.png (1200x630) and dist/apple-touch-icon.png (180x180) with resvg.
import { writeFileSync, mkdirSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import { Resvg } from "@resvg/resvg-js"
import { docsRoot, TAGLINE } from "./lib/routes.mjs"

function findFontDir() {
  for (let d = docsRoot; ; d = resolve(d, "..")) {
    const c = resolve(d, "node_modules/geist/dist/fonts/geist-sans")
    if (existsSync(c)) return c
    if (d === resolve(d, "..")) throw new Error("geist font package not found")
  }
}
const fontDir = findFontDir()
const fontFiles = ["Geist-Regular.ttf", "Geist-Medium.ttf", "Geist-SemiBold.ttf", "Geist-Bold.ttf"].map((f) => resolve(fontDir, f))
const fontOpts = { fontFiles, loadSystemFonts: false, defaultFontFamily: "Geist" }

const dist = resolve(docsRoot, "dist")
mkdirSync(dist, { recursive: true })

const brandMark = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <defs><mask id="notch"><rect width="32" height="32" fill="#fff"/><circle cx="25.5" cy="6.5" r="4.5" fill="#000"/></mask></defs>
    <rect x="2" y="2" width="28" height="28" rx="9" fill="#006FEE" mask="url(#notch)"/>
    <rect x="8" y="12" width="4" height="12" rx="2" fill="#fff"/>
    <rect x="14" y="12" width="4" height="12" rx="2" fill="#fff" fill-opacity=".7"/>
  </g>`

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fafbfd"/>
  <circle cx="1040" cy="150" r="260" fill="#006FEE" fill-opacity=".07"/>
  <circle cx="1100" cy="520" r="150" fill="#006FEE" fill-opacity=".10"/>
  <rect x="800" y="330" width="260" height="120" rx="40" fill="#006FEE" fill-opacity=".05"/>
  <circle cx="930" cy="250" r="56" fill="#006FEE" fill-opacity=".14"/>
  ${brandMark(96, 96, 3.5)}
  <text x="224" y="176" font-family="Geist" font-weight="600" font-size="44" fill="#0b0b0f">Musab UI</text>
  <text x="96" y="352" font-family="Geist" font-weight="700" font-size="76" letter-spacing="-2" fill="#0b0b0f">Yumuşak, net, sade</text>
  <text x="96" y="440" font-family="Geist" font-weight="700" font-size="76" letter-spacing="-2" fill="#006FEE">React component'leri</text>
  <text x="96" y="545" font-family="Geist" font-weight="500" font-size="30" fill="#5b6270">ui.musabustun.dev</text>
</svg>`

const render = (svg, width) =>
  new Resvg(svg, { font: fontOpts, fitTo: { mode: "width", value: width } }).render().asPng()

writeFileSync(resolve(dist, "og.png"), render(og, 1200))

const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#ffffff"/>
  ${brandMark(22, 22, 4.5).replace('id="notch"', 'id="n2"').replace("url(#notch)", "url(#n2)")}
</svg>`
writeFileSync(resolve(dist, "apple-touch-icon.png"), render(touch, 180))
console.log(`og: wrote og.png, apple-touch-icon.png (${TAGLINE})`)

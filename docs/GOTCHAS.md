# Gotchas — lessons already paid for

Each entry: symptom → cause → rule.

## Overlays & animation

**Dialog flashed small in the top-left, then jumped to the center.**
Tailwind v4 `translate-*` utilities set the CSS `translate` property; our keyframes also set
`transform: translate(-50%,-50%) scale()`. Both apply during the animation → double offset.
→ Animate the independent `scale` / `translate` / `opacity` properties in keyframes, never `transform`,
on anything Tailwind positions.

**Dialog/Drawer never closed (stuck on screen after Escape).**
Keyframes lived in a `<style>` rendered inside the Radix portal. On close Radix unmounts the style tag first,
the exit animation's keyframes vanish, `animationend` never fires, and Radix `Presence` waits forever.
→ All keyframes live in `packages/ui/src/styles/motion.css` (global). No `<style>` in components.

**"Primitive.div failed to slot onto its children" — Select/Popover/Tooltip/HoverCard/Dropdown crashed when open.**
Those Radix `Portal`s render their child with `asChild` (exactly one child allowed). We had a `<style>` plus the
content inside. (Dialog's portal wraps each child separately, which is why Dialog didn't crash.)
→ Exactly one child inside Radix portals.

**Flipped submenu covered by its parent; hover jumped between items.**
On narrow screens the submenu flips left, overlaps the parent by the parent's padding, and sits *under* it
(same z-index). → Submenus use `sideOffset 10`, `alignOffset -7`, `z-[60]`.

**Browser-pane measurements said "still open" / opacity 0.**
A hidden Claude Browser pane doesn't advance animations or `requestAnimationFrame`.
→ Show the pane, use real clicks/keys, `document.getAnimations().forEach(a => a.finish())` before measuring,
and confirm with a screenshot. Don't trust rAF-based timing loops there.

## Tokens & styling

- Switch thumb was black in dark mode because it used `bg-background` → dedicated `thumb` token (near-white in both themes).
- `primary-hover` / `danger-hover` are *darker* than base in dark mode on purpose: lighter variants failed AA with white text.
- Opacity modifiers on token colors (`bg-primary-soft/80`) work because colors are registered via `@theme inline`.
- Tailwind v4 in the package: `styles.css` uses `@import "tailwindcss" source(none)` + `@source "../components"`
  so only component sources are scanned. Consumers with Tailwind add `@source "../node_modules/@musabustun/ui/dist";`
  (path relative to their CSS file).

## Build, monorepo, packages

- Package source uses **relative** imports; the docs app maps `@/components/ui/*`, `@/lib/*`, `@/tokens` to package
  **source** via `vite.config.ts` aliases + `tsconfig.app.json` paths. Docs pages show component source with
  `../lib/cn` rewritten back to `@/lib/cn` by a small Vite plugin.
- `packages/tokens/dist` must be built before the docs app/Storybook start (ui theme imports `tokens.css`).
- tsdown/Rolldown strips `"use client"`; `packages/ui/tsdown.config.ts` re-adds it as a banner to chunks containing
  interactive modules. Keep `"use client"` at the top of interactive component sources.
- TypeScript is 7.x: `baseUrl` is rejected — use `paths` only.
- Never `npm i @musabustun/ui` (or tokens) at the repo root: it adds the published package as a root dependency.
  Workspaces link the local source anyway, but once the version moves past the saved range npm would install the
  registry copy instead. Test the published package in a separate folder.
- npm 11 warns that esbuild / @parcel/watcher install scripts aren't in `allowScripts`; builds still work.

## Docs site & Storybook

- Storybook ids keep Turkish characters: `Gösterim/Card` → `gösterim-card--docs`, `Formlar/RadioGroup` →
  `formlar-radiogroup--docs` (no hyphen inside the name). Take ids from `dist/storybook/index.json`, never guess.
- Storybook's built `index.html` uses relative asset URLs, so it works under `/storybook/` — but only with the
  trailing slash (hence no `trailingSlash: false` on Vercel).
- Tooltip demos need `TooltipProvider`; `<Toaster />` is mounted once in `apps/docs/src/App.tsx` (don't add more).
- Shared files edited by parallel agents caused conflicts → registry entries and thumbnails are split per group
  (`src/site/registry-entries/*.ts`, `src/site/docs/thumbnails/*.tsx`). Add a new fragment file per new group.
- Per-route SEO HTML: `prerender-meta.mjs` writes `dist/<route>/index.html` with static `<main>` content for non-JS
  crawlers; `main.tsx` uses `createRoot` (not `hydrateRoot`) so React simply replaces it.

## Registry (shadcn CLI 4.x)

- `registryDependencies` must be absolute URLs (`https://ui.musabustun.dev/r/<name>.json`); bare names resolve to
  shadcn's own registry.
- Theme item: declarations under a `css["@theme inline"]` key crash the CLI (`Unknown word var`) → use `cssVars.theme`.
  Top-level `@keyframes` get moved into `@theme` and dropped by Tailwind → put them under `"@layer base"`.
  Google Fonts `@import url()` gets dropped → theme depends on `@fontsource-variable/geist` (+ mono).
- Our theme overrides shadcn's `primary`, `border`, `radius-*`, `shadow-*`, `font-sans` — stock shadcn components in a
  consumer project change too (documented on `/docs/kurulum`).
- Default `shadcn init` picks a Base UI style that rewrites `asChild` → `render=`; consumers must `init --base radix`.

## Process

- A subagent that is running when the Claude process exits loses everything; check `git status` before assuming work landed.
- The owner's local ECC hooks: "GateGuard" asks for stated facts before first Bash/Write and before deletions;
  cost/loop warnings are informational.

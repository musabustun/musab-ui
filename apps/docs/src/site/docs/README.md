# Adding a page to the docs site

The site is a Vite SPA. Everything shown in the sidebar, search, component index, routes and prev/next
is derived from one list: `src/site/registry.ts`.

## 1. Add a component page

0. **Source** — the component itself lives in `packages/ui/src/components/<slug>.tsx` (the docs alias `@/components/ui/*`
   points there). Add it to `packages/ui/src/index.ts` too. The shadcn registry item (`/r/<slug>.json`) and the
   npm entry point (`@musabustun/ui/<slug>`) are generated from that file; no extra step.
1. **Demos** — one tiny file per example in `src/site/demos/<component>/<demo>.tsx`.
   Each file has a `default` export and imports from `@/components/ui/<file>` (never the barrel).
   Keep demo files self-contained: they are shown verbatim in the "Kod" tab.
2. **Page** — `src/site/docs/components/<slug>.tsx`, default-exporting a component built on `ComponentDoc`:

   ```tsx
   import { ComponentDoc, ComponentPreview } from "../kit"
   import source from "@/components/ui/foo.tsx?raw"        // full component source
   import Basic from "@/site/demos/foo/basic"
   import basicSrc from "@/site/demos/foo/basic.tsx?raw"   // same file as text, so code never drifts

   export default function FooPage() {
     return (
       <ComponentDoc
         slug="foo"                       // registry slug: title/description come from the registry
         storyId="formlar-foo--docs"      // Storybook id = "<category>-<name>--docs"; copy it from dist/storybook/index.json
         hero={<ComponentPreview code={basicSrc}><Basic /></ComponentPreview>}
         dependencies={["@radix-ui/react-foo", "clsx", "tailwind-merge"]}
         source={source}
         fileName="foo.tsx"
         usage={`import { Foo } from "@/components/ui/foo"`}
         examples={<ComponentPreview title="..." code={...}>...</ComponentPreview>}
         a11y={["..."]}
         api={[{ title: "Foo", rows: [{ name: "variant", type: '"a" | "b"', default: '"a"', description: "..." }] }]}
       />
     )
   }
   ```
   `ComponentDoc` renders the "Kurulum" tabs (npm | CLI | Manuel) and rewrites `@/components/ui/<slug>` imports in
   `usage` to `@musabustun/ui/<slug>`, so write `usage` with the `@/components/ui/...` path.
   Read the real component file for props and variants. Never invent props.
3. **Registry** — add one entry to `registry` in `src/site/registry.ts`:

   ```ts
   { slug: "foo", title: "Foo", description: "One-line description.", category: "Formlar",
     load: () => import("./docs/components/foo") }
   ```
   Categories: Başlangıç, Temeller (live under `/docs`), Formlar, Katmanlar, Gösterim, Navigasyon,
   Geri bildirim, Veri, AI & Sohbet, Grafikler, Ses, Şablonlar (live under `/components/<slug>`).
   Empty categories are hidden automatically.
4. **Thumbnail** — add a tiny static, non-interactive preview keyed by slug to the group fragment in
   `src/site/docs/thumbnails/<group>.tsx` (merged in `src/site/docs/pages/thumbnails.tsx`). New groups also get
   their own registry fragment in `src/site/registry-entries/<group>.ts` so parallel agents never edit the same file.

## 2. Add a prose page (docs / foundations)

Create `src/site/docs/pages/<name>.tsx` with a default export, using `DocHeader`, `H2`, `H3`, `P`, `Ul`, `CodeBlock`,
`Callout`, `Steps`, etc. from `../kit`. Register it with category `Başlangıç` or `Temeller`.
For foundation pages, import values from `@/tokens` (alias for `packages/tokens/src`) instead of copying them.

## 3. Registry

`npm run registry -w apps/docs` (also run by `dev` and `build`) writes `public/r/*.json` from `packages/ui/src`.
The output is git-ignored. See `scripts/build-registry.mjs`.

## 4. Sitemap

The sitemap, per-route HTML and llms files are generated at build (`scripts/prerender-meta.mjs`), so no manual step is needed.

## Building blocks (`src/site/docs/kit`)

| Piece | Use |
| --- | --- |
| `ComponentPreview` | Tabs Önizleme / Kod around a demo; pass the `?raw` source as `code` |
| `CodeBlock` | Shiki, dual theme, copy button, optional `filename` |
| `PropsTable` / `PropRow` | API tables |
| `Callout`, `Steps`/`Step`, `DocHeader` | Prose helpers |
| `H2`, `H3`, `P`, `Ul`, `InlineCode`, `A` | Use these instead of raw tags; h2/h3 feed the "Bu sayfada" TOC |
| `Swatch`, `Ramp` | Click-to-copy color chips |

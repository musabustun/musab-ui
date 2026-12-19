# Musab UI docs

The documentation site (https://ui.musabustun.dev) and Storybook (https://ui.musabustun.dev/storybook/). Vite + React + Tailwind v4.

It consumes `packages/ui` and `packages/tokens` straight from source, so run it from the repo root:

```bash
npm install
npm run dev          # docs on http://localhost:5173
npm run storybook    # Storybook on http://localhost:6006
npm run build        # tokens -> ui -> docs + storybook + registry into apps/docs/dist
```

## Layout

| Path | What |
| --- | --- |
| `src/site/registry.ts` | Page list: sidebar, search, routes, prev/next |
| `src/site/docs/` | Pages and the page kit (`ComponentDoc`, `ComponentPreview`, ...). See its README |
| `src/site/demos/` | One small file per example |
| `src/stories/` | Storybook stories |
| `scripts/build-registry.mjs` | Generates the shadcn registry into `public/r/` (git-ignored) |

## shadcn registry

`npm run registry -w apps/docs` builds `public/r/<name>.json` and `public/r/registry.json` from `packages/ui/src`.
It runs automatically before `dev` and `build`. Set `REGISTRY_BASE_URL` to test against a local server.

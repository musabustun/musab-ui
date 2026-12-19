# Musab UI

Soft, rounded React components built on Radix primitives, `cva` and Tailwind CSS v4. Light and dark themes, Geist font, 36 components.

- Docs: https://ui.musabustun.dev
- Storybook: https://ui.musabustun.dev/storybook/
- npm: [`@musabustun/ui`](https://www.npmjs.com/package/@musabustun/ui), [`@musabustun/tokens`](https://www.npmjs.com/package/@musabustun/tokens)

## Install

Pick one.

### 1. npm, without Tailwind

```bash
npm i @musabustun/ui
```

```ts
import "@musabustun/ui/styles.css"
import { Button } from "@musabustun/ui/button"
```

### 2. npm, with Tailwind CSS v4

```css
@import "@musabustun/ui/fonts.css"; /* optional, must come first */
@import "tailwindcss";
@import "@musabustun/ui/theme.css";
@source "../node_modules/@musabustun/ui/dist";
```

### 3. shadcn CLI (copy the source)

```bash
npx shadcn@latest init --base radix
npx shadcn@latest add https://ui.musabustun.dev/r/musab-theme.json
npx shadcn@latest add https://ui.musabustun.dev/r/button.json
```

The theme item maps our tokens onto shadcn's utility names (`bg-primary`, `rounded-md`, ...), so it overrides the default shadcn look in that project.

## Packages

| Package | Path | Description |
| --- | --- | --- |
| `@musabustun/tokens` | `packages/tokens` | Platform-agnostic design tokens (TypeScript + `tokens.css`). Use it in React Native. |
| `@musabustun/ui` | `packages/ui` | React components, theme and precompiled styles. |
| `docs` | `apps/docs` | Documentation site, Storybook and the shadcn registry generator. |

## Development

```bash
npm i
npm run dev          # docs site
npm run storybook    # Storybook
npm run typecheck
npm run build        # tokens, ui, docs, storybook, registry
```

## Contributing

Start with [`AGENTS.md`](AGENTS.md) (repo map, workflows, rules) and [`DESIGN.md`](DESIGN.md).
Release steps: [`docs/RELEASING.md`](docs/RELEASING.md) · Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md) · Lessons learned: [`docs/GOTCHAS.md`](docs/GOTCHAS.md).

A component is three things: the source in `packages/ui/src/components/`, a Storybook story, and a docs page with demos. `DESIGN.md` describes the design rules and `apps/docs/src/site/docs/README.md` the page checklist. The npm entry point and the shadcn registry item are generated from the source.

## License

MIT

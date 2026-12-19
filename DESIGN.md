# Design Language Brief

Personal component library. Web (React) first, React Native later.

## Positioning
- **Structure like shadcn/ui**: code is owned (copied into the repo, not an npm black box),
  built on Radix primitives, `cva` variants, `cn()` helper, simple composable API.
- **Feel like HeroUI**: soft, rounded, modern, clean, calm. Less sharp than shadcn.
- Keywords: modern, clear, simple, clean, soft.

## Decisions (agreed with the owner)
| Topic   | Decision |
|---------|----------|
| Radius  | HeroUI-level soft: Button/Input **12px**, Card **20px**, Modal/Dialog **24px**, Badge/Chip full pill, small items (checkbox) 6px |
| Color   | **Vibrant blue** primary (around `#006FEE`), neutral cool grays, semantic success/warning/danger |
| Font    | **Geist** (+ Geist Mono for code) via Google Fonts, weights 400/500/600/700 |
| Depth   | **Soft shadow + hairline border**: cards float on a soft, low-opacity, wide-blur shadow plus a very subtle 1px border |
| Themes  | Light and dark from day one |

## Architecture rules
1. **Tokens are platform-agnostic TypeScript** (`src/tokens/`): plain objects, no DOM,
   no CSS. React Native will import the same files later.
2. Two token layers: **primitives** (`blue.500`, `gray.100`) and **semantic**
   (`color.bg.surface`, `color.action.primary`, `color.text.muted`). Components use
   semantic tokens only.
3. Web turns tokens into CSS custom properties (`--ds-*`); components read only `var(--ds-*)`.
   Dark theme = a different set of semantic values under `[data-theme="dark"]`.
4. No hard-coded colors/sizes inside components.
5. Accessibility is non-negotiable: visible focus ring (soft blue ring, 2px offset),
   keyboard support (Radix handles this), WCAG AA contrast for text.
6. Motion: short and soft. `150ms` for hover/press, `200–250ms` for overlays,
   ease-out curve; press state scales to ~0.97. Respect `prefers-reduced-motion`.

## Stack
Vite + React + TypeScript, Tailwind CSS v4, Radix UI primitives,
class-variance-authority, clsx + tailwind-merge.

## Reference values (researched from HeroUI v2 source)
- Blue: 50 #e6f1fe, 100 #cce3fd, 200 #99c7fb, 300 #66aaf9, 400 #338ef7, **500 #006FEE**, 600 #005bc4, 700 #004493, 800 #002e62, 900 #001731
- Neutrals: Tailwind zinc scale. Light fg #11181C on #FFFFFF; dark fg #ECEDEE on near-black.
- Dividers: light rgba(17,17,17,0.15), dark rgba(255,255,255,0.15) — we go subtler for the hairline border (~0.08–0.10).
- Shadows (light):
  sm: 0 0 5px 0 rgb(0 0 0/.02), 0 2px 10px 0 rgb(0 0 0/.06), 0 0 1px 0 rgb(0 0 0/.3)
  md: 0 0 15px 0 rgb(0 0 0/.03), 0 2px 30px 0 rgb(0 0 0/.08), 0 0 1px 0 rgb(0 0 0/.3)
  lg: 0 0 30px 0 rgb(0 0 0/.04), 0 30px 60px 0 rgb(0 0 0/.12), 0 0 1px 0 rgb(0 0 0/.3)
  Dark: same shape, alphas .05/.2, .06/.22, .07/.26, last layer `inset 0 0 1px 0 rgb(255 255 255/.15)`.
- Sizes: Button/Input sm 32px, md 40px, lg 48px. disabled opacity .5.

## Styling contract (tokens ⇄ components) — BOTH sides must follow exactly
CSS variables are `--ds-<name>`; `src/styles/theme.css` maps them with Tailwind v4 `@theme inline`
so these utilities exist. Components use ONLY these utilities (plus standard spacing/layout utilities).

Colors (`bg-*`, `text-*`, `border-*`, `ring-*`):
`background`, `foreground`, `surface` (cards), `surface-2` (filled inputs/hover), `surface-3` (pressed/track),
`muted` (secondary text), `border` (hairline), `border-strong` (input border),
`primary`, `primary-hover`, `primary-foreground`, `primary-soft`, `primary-soft-foreground`,
`danger`, `danger-hover`, `danger-foreground`, `danger-soft`, `danger-soft-foreground`,
`success`, `success-foreground`, `success-soft`, `success-soft-foreground`,
`warning`, `warning-foreground`, `warning-soft`, `warning-soft-foreground`,
`focus` (ring color), `overlay` (modal backdrop, already translucent),
`thumb` (switch/slider thumb, near-white in both themes).

Radius: `rounded-sm` 6px, `rounded-md` 12px (button/input), `rounded-lg` 20px (card), `rounded-xl` 24px (dialog), `rounded-full`.
Shadow: `shadow-sm`, `shadow-md`, `shadow-lg` (values above, theme-aware).
Font: `font-sans` = Geist, `font-mono` = Geist Mono.
Motion: `duration-150` hover/press, `duration-200` overlays, `ease-out`.
Theme switch: `data-theme="dark"` on `<html>`.

## Definition of done (every component, every phase)
1. `src/components/ui/<name>.tsx` — follows the styling contract.
2. `src/stories/<name>.stories.tsx` — Storybook story (CSF3): default + every variant/size/state; uses `tags: ["autodocs"]`.
3. `src/site/docs/components/<name>.tsx` — docs page registered in `src/site/registry.ts`
   (title, one-line description, category, live demos, usage code snippet, props table).
4. Turkish UI copy in demos is fine; code, prop names and comments in English.

## Site
Public docs at **ui.musabustun.dev** (Vite SPA in `web/`, routes via react-router).
Storybook static build is served under `/storybook/`.
Voice of the site: calm, confident, short sentences. Same tokens as the library — the site is the first consumer.

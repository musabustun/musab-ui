# AGENTS.md — Musab UI

Start here. This file is the entry point for any agent (Claude, Codex, Cursor…) working in this repo.
Read it fully, then the doc that matches your task (table at the bottom).

## What this is

**Musab UI** is a personal React component library with its own design language:
*shadcn/ui structure* (owned code, Radix primitives, `cva`, `cn`) with a *HeroUI-like feel*
(soft, rounded, calm). Web first; React Native will reuse the tokens.

| Surface | Where |
| --- | --- |
| Docs site | https://ui.musabustun.dev (Vercel, auto-deploys on push to `main`) |
| Storybook | https://ui.musabustun.dev/storybook/ |
| Registry (shadcn CLI) | `https://ui.musabustun.dev/r/<slug>.json`, index at `/r/registry.json` |
| npm | `@musabustun/ui`, `@musabustun/tokens` (public, MIT) |
| GitHub | https://github.com/musabustun/musab-ui (public, MIT) |

Owner: `musabustun`. The owner speaks **Turkish** — reply to them in Turkish. Code, identifiers,
comments, commit messages and these docs stay in English. UI copy on the docs site is Turkish.

## Repo layout (npm workspaces)

```
.
├── AGENTS.md / CLAUDE.md      ← you are here
├── DESIGN.md                  ← design language + styling contract (read before touching UI)
├── docs/                      ← RELEASING, ROADMAP, GOTCHAS
├── vercel.json                ← Vercel config for the whole monorepo (build + headers + SPA rewrite)
├── packages/
│   ├── tokens/                ← @musabustun/tokens: platform-agnostic TS tokens (no DOM) + tokens.css
│   │   ├── src/{primitives,semantic,color,toCssVars,index}.ts
│   │   └── scripts/build-css.ts   → dist/tokens.css (:root light + [data-theme="dark"])
│   └── ui/                    ← @musabustun/ui: 36 components
│       ├── src/components/*.tsx   (RELATIVE imports only: ../lib/cn, ./button)
│       ├── src/lib/cn.ts
│       ├── src/styles/{fonts,theme,motion,styles}.css
│       ├── tsdown.config.ts       → dist/<component>.js + .d.ts per component
│       └── scripts/build-css.mjs  → dist/styles.css (precompiled), theme.css, fonts.css
└── apps/
    └── docs/                  ← Vite SPA (react-router) + Storybook 11 = the public site
        ├── src/site/          ← registry.ts, registry-entries/, docs/{kit,pages,components,thumbnails}, demos/, layout/, landing/
        ├── src/stories/       ← Storybook stories (CSF3)
        ├── src/showcase/      ← legacy demo dumps (mineable, not routed)
        ├── .storybook/
        └── scripts/           ← build-registry.mjs, og.mjs, prerender-meta.mjs, lib/routes.mjs
```

The docs app imports library **source**, not `dist`: `@/components/ui/*` → `packages/ui/src/components/*`,
`@/lib/*` → `packages/ui/src/lib/*`, `@/tokens` → `packages/tokens/src` (see `apps/docs/vite.config.ts`
and `tsconfig.app.json`). Edit a component once; site, Storybook, registry and npm all follow.

## Commands (run at repo root)

| Command | Does |
| --- | --- |
| `npm i` | install all workspaces |
| `npm run dev` | builds tokens, generates registry, starts docs at http://localhost:5173 |
| `npm run storybook` | Storybook dev at :6006 |
| `npm run typecheck` | `tsc` in every workspace — must be clean |
| `npm run build` | tokens → ui → docs (`build:all`: registry → vite → og.png → per-route HTML/sitemap/robots/llms → storybook) |
| `npm run build:packages` | only the two npm packages |
| `npm run pack:check` | dry-run of what would be published |

`packages/tokens/dist` must exist before the docs app runs (the ui theme imports `@musabustun/tokens/tokens.css`);
the root `dev`/`storybook`/`build` scripts handle it.

## Adding a component — definition of done

A component is **not done** until all of these exist and `npm run typecheck && npm run build` pass:

1. `packages/ui/src/components/<slug>.tsx` — follows the styling contract in `DESIGN.md`; relative imports;
   `"use client"` at the top if it is interactive; `data-slot="<slug>"` on parts; export from `packages/ui/src/index.ts`.
   New Radix/third-party deps go into `packages/ui/package.json` `dependencies`.
2. `apps/docs/src/stories/<slug>.stories.tsx` — see `apps/docs/src/stories/README.md`.
3. Docs page `apps/docs/src/site/docs/components/<slug>.tsx` + demos in `apps/docs/src/site/demos/<slug>/` +
   registry entry + thumbnail — see `apps/docs/src/site/docs/README.md`.
4. Registry JSON, npm entry point, sitemap, per-route SEO HTML and llms.txt are **generated** — no manual step.
5. Verify in a browser (light + dark, keyboard, open/close for overlays), not just `tsc`.

## Hard rules

- **Styling contract only** (`DESIGN.md`): semantic utilities (`bg-surface`, `text-muted`, `rounded-md`…).
  No hex values, no Tailwind palette colors (`bg-blue-500`), no arbitrary colors in components.
- **No `<style>` tags inside components.** All keyframes live in `packages/ui/src/styles/motion.css`.
  (A style tag inside a Radix portal unmounts with it and breaks exit animations — see `docs/GOTCHAS.md`.)
- **Animate `scale` / `translate` properties, not `transform`,** on anything Tailwind positions with `translate-*`.
- **Never invent props** in docs or stories — read the component file.
- Accessibility is non-negotiable: Radix for behavior, visible focus ring, WCAG AA contrast (tokens are checked).
- Don't commit secrets: `.env*` and `.vercel/` are git-ignored; keep it that way. `COMPONENTS.md` (private research
  notes) is excluded via `.git/info/exclude` and must stay out of the public repo.
- Commit format: `<type>: <description>` (feat, fix, refactor, docs, chore, perf, test, ci).
- Never publish to npm or change Vercel/DNS without the owner's go-ahead; npm publishing needs the owner's 2FA.

## Working style the owner asked for

- Clarify the design intent with the owner first, then delegate.
- Scale subagents to the task: **haiku** for reading/research/inventory, **sonnet** for writing code;
  run independent pieces in parallel, never two agents on the same file. Give each agent the exact
  files it owns and the shared contract (`DESIGN.md`).
- Verify every agent's result yourself (build + browser) before reporting it as done.
- Keep the owner informed about cost; this project has used many parallel agents.

## Docs map

| Read this | When |
| --- | --- |
| `DESIGN.md` | any UI work: decisions, tokens, styling contract |
| `apps/docs/src/site/docs/README.md` | adding a docs page / component page |
| `apps/docs/src/stories/README.md` | writing stories |
| `packages/ui/README.md`, `packages/tokens/README.md` | what npm users see |
| `docs/RELEASING.md` | deploying the site, publishing to npm, DNS, versions |
| `docs/ROADMAP.md` | current status, backlog (next components), known issues |
| `docs/GOTCHAS.md` | hard-won lessons — read before debugging overlays, builds, registry, Storybook |

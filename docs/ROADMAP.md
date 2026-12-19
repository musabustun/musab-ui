# Roadmap & status

_Last updated: 2026-12-19._

## Shipped (v0.1.x)

36 components, each with a docs page, Storybook stories and a registry item:

- **Formlar:** Button, Input, Textarea, Label, Checkbox, Switch, Select, Radio Group, Slider, Toggle, Toggle Group, Field
- **Katmanlar:** Dialog, Drawer, Popover, Tooltip, Hover Card, Dropdown Menu, Context Menu, Toast
- **Gösterim:** Card, Badge, Avatar (+ group), Accordion, Collapsible, Separator, Table, Kbd, Scroll Area
- **Geri bildirim:** Alert, Progress (+ circular), Skeleton, Spinner
- **Navigasyon:** Tabs, Pagination (+ `usePagination`), Breadcrumb

Also: platform-agnostic tokens package, docs site (landing, install, theming, React Native, 5 foundation pages,
component index, ⌘K search, light/dark/system theme), Storybook, shadcn registry, npm packages,
SEO/OG/GEO (per-route HTML, JSON-LD, og.png, sitemap, robots, llms.txt).

## Next: phase 2 — advanced components (on hold until the owner restarts it)

Goal: our own versions of the component set found in premium kits, built in **our** design language
(never copy third-party source or exact styling). The owner's private inventory with notes is `COMPONENTS.md`
(local only, not in git). Proposed order and grouping — one parallel agent per group, each group shipped
with docs + stories + registry before the next starts:

1. **Forms & feedback:** Number Stepper, Native Select, Inline Select, Checkbox/Radio button groups, Drop Zone,
   Segmented control, Rating, Trend Chip, Number Value, Emoji reaction button, Cell-style setting rows
   (select/slider/switch/color in list rows), Stepper.
2. **Data display & layout:** Empty State, KPI (+ group), Timeline, List View, Item Card (+ group), Widget,
   File Tree, Floating TOC, Carousel (Embla), Kanban (dnd-kit), Data Grid (TanStack Table + Virtual),
   Resizable (react-resizable-panels), Agenda/calendar list, Action Bar, Map (MapLibre).
3. **Navigation & app shell:** Command palette (cmdk), Navbar, Sidebar, App Layout.
4. **AI & chat:** Chat message (+ actions, attachments, sources, tool call), conversation, chat list, prompt
   input + suggestions, model selector, reasoning / chain-of-thought, agent progress, approval card,
   loaders + text shimmer, Markdown (react-markdown), Code Block (Shiki).
5. **Charts:** area, bar, line, composed, pie, radar, radial + shared chart tooltip (Recharts), themed from tokens.
6. **Voice & audio:** audio player, waveform (wavesurfer.js), voice visualizer, mic selector, speech input.
7. **Rich content & pickers:** rich text editor (Tiptap), emoji picker.
8. **Templates:** dashboard, mail, chat, CRM, finances — full pages composed from the above.

Third-party libraries were pre-approved by the owner (Recharts, TanStack Table/Virtual, dnd-kit, Embla, cmdk,
react-resizable-panels, Tiptap, Shiki, react-markdown, MapLibre, wavesurfer.js, an emoji picker). Add them to
`packages/ui` `dependencies` (or make heavy ones separate entry points) and to the registry item dependencies.

Phase 2 changes the public API: release it as a **minor** bump (`0.2.0`).

## Known issues / small backlog

- Storybook sidebar ignores `storySort` order (Temeller should be first; it is alphabetical). Config in
  `apps/docs/.storybook/preview.tsx` looks right — investigate Storybook 11 behavior.
- Unknown URLs render the app's 404 view but return HTTP 200 (SPA fallback). Consider a `404.html` + Vercel config.
- One shared `og.png` for every page; per-component OG images would be nicer.
- `apps/docs/scripts/lib/routes.mjs` parses registry `.ts` files with a regex; entries must stay single-line
  `{ slug, title, description, category, ... }` objects or SEO generation silently drops them.
- `0.0.0-stage` placeholder versions on npm (see `docs/RELEASING.md`).
- Overlay components were fixed in 0.1.1; Tooltip, Toast and Context Menu were not re-tested in a browser after
  the motion refactor — do that at the start of the next UI session.
- `apps/docs/src/showcase/*` are legacy demo dumps; delete once nothing references them.
- React Native: only tokens exist. A `@musabustun/native` package (RN components on the same tokens) is the
  next platform step after phase 2.
- Fonts load from Google Fonts in `packages/ui/src/styles/fonts.css`; the registry theme uses `@fontsource-variable/*`.
  Consider self-hosting for privacy/perf in the npm package too.

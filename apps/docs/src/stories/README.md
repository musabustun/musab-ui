# Writing stories

Every component in `src/components/ui/<name>.tsx` ships with `src/stories/<name>.stories.tsx` (CSF3).

## Template

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Thing } from "@/components/ui/thing"

const meta = {
  title: "Formlar/Thing",        // category/Name
  component: Thing,
  args: { children: "Örnek" },
  argTypes: { variant: { control: "select", options: ["a", "b"] } }, // only real props
} satisfies Meta<typeof Thing>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
```

Rules:
- `tags: ["autodocs"]` is on by default (see `.storybook/preview.tsx`); do not repeat it.
- Read the component for its real props/variants, never invent. Cover: Default, each variant, each size, disabled/invalid/loading, and one composition story.
- Compound components (Dialog, Tabs, Card): use `render`; for overlays add an `OpenByDefault` story with `defaultOpen`.
- Use `@/` imports and semantic Tailwind utilities (`bg-surface`, `text-muted`). No hard-coded colors.
- Use `fn()` from `storybook/test` for callback args.
- Theme: toggle Light/Dark in the toolbar (sets `data-theme` on `<html>`).

## Categories (sidebar order)
`Temeller` (tokens), `Formlar`, `Katmanlar` (overlays), `Gösterim`, `Gezinme`, `Geri bildirim`, then others.

## Commands
- `npm run storybook` dev on :6006
- `npm run build-storybook` -> `dist/storybook`
- `npm run build:all` -> app + Storybook (served at `/storybook/`)

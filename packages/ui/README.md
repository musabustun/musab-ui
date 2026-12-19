# @musabustun/ui

Soft, rounded React components built on Radix primitives, `cva` variants and Tailwind CSS v4. Light and dark themes, Geist font.

Docs and live examples: https://ui.musabustun.dev

## Install

```bash
npm install @musabustun/ui react react-dom
```

Requires React 19.

## Styles

### A) Without Tailwind (precompiled)

```ts
import "@musabustun/ui/styles.css"
```

This single file contains the tokens, the Geist font import, base styles, keyframes and every utility the components use.

### B) With Tailwind CSS v4

```css
/* app.css */
@import "@musabustun/ui/fonts.css"; /* optional: Geist from Google Fonts. Must come first. */
@import "tailwindcss";
@import "@musabustun/ui/theme.css";

/* Let Tailwind see the classes used inside the components.
   The path is relative to this stylesheet. */
@source "../node_modules/@musabustun/ui/dist";
```

`theme.css` imports `@musabustun/tokens/tokens.css`, maps the tokens to Tailwind (`bg-primary`, `rounded-md`, `shadow-sm`, ...) and adds the base layer and overlay keyframes.

## Usage

```tsx
import { Button } from "@musabustun/ui"
// or, for the smallest import graph:
import { Card, CardContent } from "@musabustun/ui/card"

export function Example() {
  return (
    <Card>
      <CardContent>
        <Button variant="solid">Save</Button>
      </CardContent>
    </Card>
  )
}
```

Every component has its own entry point (`@musabustun/ui/button`, `@musabustun/ui/dialog`, ...). Interactive components ship with `"use client"` and work in the Next.js App Router. Wrap tooltips in `TooltipProvider` and mount `<Toaster />` once to use `toast()`.

## Theming

Set `data-theme="dark"` on `<html>` (or any ancestor) to switch to the dark theme:

```ts
document.documentElement.dataset.theme = "dark"
```

All colors, radii, shadows and fonts are `--ds-*` CSS variables from `@musabustun/tokens`; override them to customize.

## License

MIT

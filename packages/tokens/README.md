# @musabustun/tokens

Platform-agnostic design tokens for the Musab UI library. Plain TypeScript objects with no DOM and no runtime dependencies, so the same values can feed web CSS and React Native.

## Install

```bash
npm install @musabustun/tokens
```

## Usage

```ts
import { lightTheme, darkTheme, toCssVars } from "@musabustun/tokens"

lightTheme.color.primary // semantic token
toCssVars(darkTheme)     // { "--ds-background": "...", ... }
```

Primitives (`blue`, `zinc`, `radius`, `shadow`, ...) and the semantic `lightTheme` / `darkTheme` objects are exported from the root.

## CSS variables

```css
@import "@musabustun/tokens/tokens.css";
```

`tokens.css` defines the `--ds-*` custom properties on `:root` (light) and `[data-theme="dark"]`.

Docs: https://ui.musabustun.dev

## License

MIT

import type { Decorator, Preview } from "@storybook/react-vite"
import { withThemeByDataAttribute } from "@storybook/addon-themes"
import "../src/index.css"

const withSurface: Decorator = (Story, { parameters }) => {
  if (parameters.layout === "fullscreen") return <Story />
  return (
    <div className="bg-background font-sans text-foreground">
      <Story />
    </div>
  )
}

const preview: Preview = {
  tags: ["autodocs"],
  decorators: [
    withSurface,
    withThemeByDataAttribute({
      themes: { light: "light", dark: "dark" },
      defaultTheme: "light",
      attributeName: "data-theme",
    }),
  ],
  parameters: {
    layout: "centered",
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    backgrounds: { disabled: true },
    options: {
      storySort: {
        order: ["Temeller", "Formlar", "Katmanlar", "Gösterim", "Gezinme", "Geri bildirim", "*"],
      },
    },
    a11y: { test: "todo" },
  },
}

export default preview

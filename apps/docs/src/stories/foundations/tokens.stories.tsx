import type { Meta, StoryObj } from "@storybook/react-vite"
import { blue, darkTheme, fontSize, fontWeight, lightTheme, radius, shadow, zinc } from "@/tokens"

const meta = {
  title: "Temeller/Tokens",
  parameters: { layout: "padded", controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const label = "text-xs text-muted font-mono"

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="h-14 rounded-md border border-border" style={{ background: value }} />
      <span className="text-xs font-medium">{name}</span>
      <span className={label}>{value}</span>
    </div>
  )
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">{children}</div>
}

export const SemanticColors: Story = {
  name: "Semantik renkler",
  render: () => (
    <div className="flex flex-col gap-8">
      {([["Light", lightTheme], ["Dark", darkTheme]] as const).map(([name, theme]) => (
        <section key={name} className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold">{name}</h3>
          <Grid>
            {Object.entries(theme.color).map(([k, v]) => (
              <Swatch key={k} name={k} value={v} />
            ))}
          </Grid>
        </section>
      ))}
    </div>
  ),
}

export const Palette: Story = {
  name: "Palet (primitives)",
  render: () => (
    <div className="flex flex-col gap-8">
      {([["Blue", blue], ["Zinc", zinc]] as const).map(([name, scale]) => (
        <section key={name} className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold">{name}</h3>
          <Grid>
            {Object.entries(scale).map(([k, v]) => (
              <Swatch key={k} name={`${name.toLowerCase()}.${k}`} value={v} />
            ))}
          </Grid>
        </section>
      ))}
    </div>
  ),
}

export const Radius: Story = {
  name: "Köşe yarıçapı",
  render: () => (
    <Grid>
      {Object.entries(radius).map(([k, v]) => (
        <div key={k} className="flex flex-col items-start gap-2">
          <div
            className="size-20 border border-border-strong bg-primary-soft"
            style={{ borderRadius: Math.min(v, 40) }}
          />
          <span className="text-xs font-medium">{k}</span>
          <span className={label}>{v}px</span>
        </div>
      ))}
    </Grid>
  ),
}

export const Shadows: Story = {
  name: "Gölgeler",
  render: () => (
    <div className="flex flex-col gap-8">
      {([["light", "#ffffff"], ["dark", "#09090b"]] as const).map(([mode, bg]) => (
        <div key={mode} className="rounded-lg p-8" style={{ background: bg }}>
          <div className="flex flex-wrap gap-8">
            {(Object.keys(shadow[mode]) as Array<keyof typeof shadow.light>).map((k) => (
              <div
                key={k}
                className="flex size-28 items-center justify-center rounded-lg text-sm font-medium"
                style={{
                  boxShadow: shadow[mode][k],
                  background: mode === "light" ? "#fff" : "#18181b",
                  color: mode === "light" ? "#11181c" : "#ecedee",
                }}
              >
                {mode} {k}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}

export const Typography: Story = {
  name: "Tipografi",
  render: () => (
    <div className="flex flex-col gap-4">
      {Object.entries(fontSize).map(([k, v]) => (
        <div key={k} className="flex items-baseline gap-4">
          <span className={`${label} w-20 shrink-0`}>{k} · {v}px</span>
          <span style={{ fontSize: v }}>Sakin, net ve yumuşak arayüzler</span>
        </div>
      ))}
      <div className="mt-4 flex flex-col gap-2">
        {Object.entries(fontWeight).map(([k, v]) => (
          <div key={k} className="flex items-baseline gap-4">
            <span className={`${label} w-20 shrink-0`}>{k} · {v}</span>
            <span className="text-xl" style={{ fontWeight: v }}>Geist {k}</span>
          </div>
        ))}
        <p className="mt-2 font-mono text-sm">Geist Mono — const ui = "musab"</p>
      </div>
    </div>
  ),
}

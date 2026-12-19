import { Button } from "@/components/ui/button"
import { MonitorIcon, MoonIcon, SunIcon } from "../icons"
import { setThemePreference, useThemePreference, type ThemePreference } from "./theme"

const ORDER: ThemePreference[] = ["light", "dark", "system"]
const LABEL: Record<ThemePreference, string> = { light: "Açık", dark: "Koyu", system: "Sistem" }

/** Cycles light -> dark -> system. */
export function ThemeToggle() {
  const pref = useThemePreference()
  const next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length]
  const Icon = pref === "light" ? SunIcon : pref === "dark" ? MoonIcon : MonitorIcon
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setThemePreference(next)}
      aria-label={`Tema: ${LABEL[pref]}. ${LABEL[next]} temaya geç`}
      title={`Tema: ${LABEL[pref]}`}
    >
      <Icon className="size-[18px]" />
    </Button>
  )
}

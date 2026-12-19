import { useSyncExternalStore } from "react"

export type ThemePreference = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"

const STORAGE_KEY = "musab-ui-theme"
const listeners = new Set<() => void>()
const media = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null

function readPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === "light" || value === "dark" ? value : "system"
  } catch {
    return "system"
  }
}

let preference: ThemePreference = readPreference()

function resolve(pref: ThemePreference): ResolvedTheme {
  if (pref === "system") return media?.matches ? "dark" : "light"
  return pref
}

function apply() {
  document.documentElement.dataset.theme = resolve(preference)
  listeners.forEach((l) => l())
}

media?.addEventListener("change", () => {
  if (preference === "system") apply()
})

export function setThemePreference(next: ThemePreference) {
  preference = next
  try {
    if (next === "system") localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // storage unavailable: keep in memory only
  }
  apply()
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(subscribe, () => preference, () => "system")
}

export function useResolvedTheme(): ResolvedTheme {
  return useSyncExternalStore(subscribe, () => resolve(preference), () => "light")
}

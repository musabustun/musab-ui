import { useEffect, useState, type RefObject } from "react"
import { cn } from "@/lib/cn"

interface Heading {
  id: string
  text: string
  level: 2 | 3
}

function slugify(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
}

function sameHeadings(a: Heading[], b: Heading[]) {
  return a.length === b.length && a.every((h, i) => h.id === b[i].id && h.text === b[i].text)
}

/** Collects h2/h3 from the article (skipping demo panels) and gives them ids. */
export function useHeadings(ref: RefObject<HTMLElement | null>) {
  const [headings, setHeadings] = useState<Heading[]>([])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const scan = () => {
      const seen = new Set<string>()
      const next: Heading[] = []
      root.querySelectorAll<HTMLElement>("h2, h3").forEach((el) => {
        if (el.closest("[data-demo-panel]")) return
        let id = el.id || slugify(el.textContent ?? "")
        while (!id || seen.has(id)) id = `${id}-x`
        seen.add(id)
        el.id = id
        next.push({ id, text: el.textContent ?? "", level: el.tagName === "H2" ? 2 : 3 })
      })
      setHeadings((prev) => (sameHeadings(prev, next) ? prev : next))
    }
    scan()
    const observer = new MutationObserver(scan)
    observer.observe(root, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [ref])

  return headings
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string | undefined>()
  useEffect(() => {
    if (ids.length === 0) return
    let frame = 0
    const update = () => {
      frame = 0
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [ids])
  return active
}

export function Toc({ headings }: { headings: Heading[] }) {
  const active = useScrollSpy(headings.map((h) => h.id))
  if (headings.length < 2) return null
  return (
    <nav aria-label="Bu sayfada" className="text-sm">
      <h4 className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">Bu sayfada</h4>
      <ul className="space-y-0.5 border-l border-border">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={cn(
                "-ml-px block rounded-r-sm border-l py-1.5 pr-2 leading-snug transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                h.level === 3 ? "pl-7" : "pl-4",
                active === h.id ? "border-primary font-medium text-foreground" : "border-transparent text-muted hover:text-foreground",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

import { useEffect, useState } from "react"
import { NavLink } from "react-router"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Kbd } from "@/components/ui/kbd"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/cn"
import { GITHUB_URL, STORYBOOK_URL } from "../config"
import { GithubIcon, MenuIcon, SearchIcon } from "../icons"
import { ThemeToggle } from "../theme/ThemeToggle"
import { SearchDialog } from "./SearchDialog"
import { SidebarNav } from "./SidebarNav"
import { Wordmark } from "./Wordmark"

const linkClass = "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"

function TopLink({ to, children }: { to: string; children: string }) {
  return (
    <NavLink to={to} className={({ isActive }) => cn(linkClass, isActive ? "text-foreground" : "text-muted hover:text-foreground")}>
      {children}
    </NavLink>
  )
}

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:shadow-md">
        İçeriğe geç
      </a>
      <div className="mx-auto flex h-14 w-full max-w-[90rem] items-center gap-2 px-4 sm:px-6 lg:px-8">
        <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
          <DrawerTrigger asChild>
            <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" aria-label="Menüyü aç">
              <MenuIcon className="size-5" />
            </Button>
          </DrawerTrigger>
          <DrawerContent side="left" className="w-72 gap-0 p-0">
            <DrawerHeader className="p-4 pb-2">
              <DrawerTitle>Menü</DrawerTitle>
              <DrawerDescription className="sr-only">Sayfalar arasında gezin.</DrawerDescription>
            </DrawerHeader>
            <ScrollArea className="min-h-0 flex-1 px-3">
              <SidebarNav onNavigate={() => setMenuOpen(false)} />
            </ScrollArea>
          </DrawerContent>
        </Drawer>

        <Wordmark />

        <nav aria-label="Ana menü" className="ml-4 hidden items-center gap-0.5 md:flex">
          <TopLink to="/docs">Dokümantasyon</TopLink>
          <TopLink to="/components">Component'ler</TopLink>
          <a href={STORYBOOK_URL} className={cn(linkClass, "text-muted hover:text-foreground")}>Storybook</a>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="outline" size="sm" onClick={() => setSearchOpen(true)} aria-label="Ara" className="hidden h-9 w-56 justify-between px-3 font-normal text-muted sm:inline-flex">
            <span className="flex items-center gap-2"><SearchIcon />Ara…</span>
            <span className="flex gap-1"><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setSearchOpen(true)} aria-label="Ara" className="sm:hidden">
            <SearchIcon className="size-[18px]" />
          </Button>
          {GITHUB_URL && (
            <Button asChild variant="ghost" size="icon">
              <a href={GITHUB_URL} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubIcon className="size-[18px]" /></a>
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}

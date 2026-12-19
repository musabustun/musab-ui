import { Link } from "react-router"
import { GITHUB_URL, SITE_NAME, STORYBOOK_URL } from "../config"

const link = "rounded-sm transition-colors duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {SITE_NAME}. Yumuşak, net, sade.</p>
        <nav aria-label="Alt bilgi" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/docs" className={link}>Dokümantasyon</Link>
          <Link to="/components" className={link}>Component'ler</Link>
          <a href={STORYBOOK_URL} className={link}>Storybook</a>
          {GITHUB_URL && <a href={GITHUB_URL} className={link} target="_blank" rel="noreferrer">GitHub</a>}
        </nav>
      </div>
    </footer>
  )
}

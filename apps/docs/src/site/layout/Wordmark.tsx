import { Link } from "react-router"
import { SITE_NAME } from "../config"

export function Mark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <mask id="mark-notch">
          <rect width="32" height="32" fill="#fff" />
          <circle cx="25.5" cy="6.5" r="4.5" fill="#000" />
        </mask>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="9" fill="var(--ds-primary)" mask="url(#mark-notch)" />
      <rect x="8" y="12" width="4" height="12" rx="2" fill="#fff" />
      <rect x="14" y="12" width="4" height="12" rx="2" fill="#fff" fillOpacity=".7" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <Link
      to="/"
      className="-ml-1 inline-flex items-center gap-2 rounded-md px-1 py-1 text-[15px] font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
    >
      <Mark />
      {SITE_NAME}
    </Link>
  )
}

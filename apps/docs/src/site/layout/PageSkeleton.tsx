/** Suspense fallback built from plain divs + tokens (same shape as a doc page). */
export function PageSkeleton() {
  return (
    <div role="status" aria-label="Yükleniyor" className="animate-pulse space-y-4">
      <div className="h-10 w-2/3 rounded-md bg-surface-2" />
      <div className="h-5 w-full max-w-md rounded-md bg-surface-2" />
      <div className="h-5 w-1/2 rounded-md bg-surface-2" />
      <div className="mt-8 h-56 rounded-lg bg-surface-2" />
      <div className="h-5 w-3/4 rounded-md bg-surface-2" />
    </div>
  )
}

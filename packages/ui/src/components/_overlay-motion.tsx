// Shared keyframes + class for floating panels, drawers and toasts. Dependency-free.
export const OVERLAY_CLASS = "ds-overlay"

const STYLES = `
@keyframes ds-ov-in { from { opacity: 0; transform: translate(var(--ds-ov-x, 0), var(--ds-ov-y, 0)) scale(0.96) } to { opacity: 1; transform: none } }
@keyframes ds-ov-out { from { opacity: 1; transform: none } to { opacity: 0; transform: scale(0.96) } }
.ds-overlay { transform-origin: var(--radix-popper-transform-origin); }
.ds-overlay[data-state="open"], .ds-overlay[data-state="delayed-open"], .ds-overlay[data-state="instant-open"] { animation: ds-ov-in 150ms ease-out }
.ds-overlay[data-state="closed"] { animation: ds-ov-out 100ms ease-out forwards }
.ds-overlay[data-side="top"] { --ds-ov-y: 6px }
.ds-overlay[data-side="bottom"] { --ds-ov-y: -6px }
.ds-overlay[data-side="left"] { --ds-ov-x: 6px }
.ds-overlay[data-side="right"] { --ds-ov-x: -6px }

@keyframes ds-sheet-in-right { from { transform: translateX(100%) } to { transform: none } }
@keyframes ds-sheet-out-right { from { transform: none } to { transform: translateX(100%) } }
@keyframes ds-sheet-in-left { from { transform: translateX(-100%) } to { transform: none } }
@keyframes ds-sheet-out-left { from { transform: none } to { transform: translateX(-100%) } }
@keyframes ds-sheet-in-top { from { transform: translateY(-100%) } to { transform: none } }
@keyframes ds-sheet-out-top { from { transform: none } to { transform: translateY(-100%) } }
@keyframes ds-sheet-in-bottom { from { transform: translateY(100%) } to { transform: none } }
@keyframes ds-sheet-out-bottom { from { transform: none } to { transform: translateY(100%) } }
@keyframes ds-sheet-fade-in { from { opacity: 0 } to { opacity: 1 } }
@keyframes ds-sheet-fade-out { from { opacity: 1 } to { opacity: 0 } }
.ds-sheet-overlay[data-state="open"] { animation: ds-sheet-fade-in 250ms ease-out }
.ds-sheet-overlay[data-state="closed"] { animation: ds-sheet-fade-out 200ms ease-out forwards }
${(["right", "left", "top", "bottom"] as const)
  .map(
    (s) => `.ds-sheet[data-side="${s}"][data-state="open"] { animation: ds-sheet-in-${s} 250ms ease-out }
.ds-sheet[data-side="${s}"][data-state="closed"] { animation: ds-sheet-out-${s} 200ms ease-out forwards }`,
  )
  .join("\n")}

@keyframes ds-toast-in { from { opacity: 0; transform: translateX(calc(100% + 1rem)) } to { opacity: 1; transform: translateX(0) } }
@keyframes ds-toast-out { from { opacity: 1 } to { opacity: 0; transform: scale(0.95) } }
@keyframes ds-toast-swipe-out { from { transform: translateX(var(--radix-toast-swipe-end-x)) } to { transform: translateX(calc(100% + 1rem)) } }
.ds-toast[data-state="open"] { animation: ds-toast-in 250ms ease-out }
.ds-toast[data-state="closed"] { animation: ds-toast-out 100ms ease-out forwards }
.ds-toast[data-swipe="move"] { transform: translateX(var(--radix-toast-swipe-move-x)); transition: none }
.ds-toast[data-swipe="cancel"] { transform: translateX(0); transition: transform 200ms ease-out }
.ds-toast[data-swipe="end"] { animation: ds-toast-swipe-out 100ms ease-out forwards }

@media (prefers-reduced-motion: reduce) {
  .ds-overlay, .ds-sheet, .ds-sheet-overlay, .ds-toast { animation: none !important }
}
`

export function OverlayMotionStyles() {
  return <style>{STYLES}</style>
}

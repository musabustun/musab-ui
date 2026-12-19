import { useEffect, useState } from "react"
import { cn } from "@/lib/cn"
import { CheckIcon, CopyIcon } from "../../icons"
import { highlight, type CodeLang } from "./highlight"
import { useCopy } from "./useCopy"

export interface CodeBlockProps {
  code: string
  lang?: CodeLang
  /** Optional file name shown in a header bar. */
  filename?: string
  className?: string
}

export function CodeBlock({ code, lang = "tsx", filename, className }: CodeBlockProps) {
  const trimmed = code.replace(/\n+$/, "")
  const [html, setHtml] = useState<string | null>(null)
  const { copied, copy } = useCopy()

  useEffect(() => {
    let cancelled = false
    highlight(trimmed, lang)
      .then((out) => !cancelled && setHtml(out))
      .catch(() => !cancelled && setHtml(null))
    return () => {
      cancelled = true
    }
  }, [trimmed, lang])

  return (
    <figure className={cn("group relative overflow-hidden rounded-lg border border-border bg-surface-2/60", className)}>
      {filename && (
        <figcaption className="flex h-10 items-center border-b border-border px-4 font-mono text-xs text-muted">
          {filename}
        </figcaption>
      )}
      <div className={cn("max-h-[32rem] overflow-auto p-4 font-mono text-[13px] leading-relaxed", !filename && "pr-14 sm:pr-32")} tabIndex={0}>
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="m-0"><code className="block w-max min-w-full">{trimmed}</code></pre>
        )}
      </div>
      <button
        type="button"
        onClick={() => copy(trimmed)}
        className={cn(
          "absolute right-2 flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-muted shadow-sm transition duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus active:scale-[0.97]",
          filename ? "top-1.5" : "top-2",
        )}
      >
        {copied ? <CheckIcon className="size-3.5 text-success" /> : <CopyIcon className="size-3.5" />}
        <span aria-live="polite" className="sr-only sm:not-sr-only">{copied ? "Kopyalandı" : "Kopyala"}</span>
      </button>
    </figure>
  )
}

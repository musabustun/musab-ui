import type { ReactNode } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/cn"
import { CodeBlock } from "./CodeBlock"

export interface ComponentPreviewProps {
  /** Live demo. Render the demo component from src/site/demos. */
  children: ReactNode
  /** Raw source of the same demo file (import it with `?raw`). */
  code: string
  title?: string
  description?: string
  filename?: string
  /** Align content to the start instead of centering it. */
  align?: "center" | "start"
  className?: string
  panelClassName?: string
}

export function ComponentPreview({ children, code, title, description, filename, align = "center", className, panelClassName }: ComponentPreviewProps) {
  return (
    <div className={cn("not-prose my-6", className)}>
      {(title || description) && (
        <div className="mb-3">
          {title && <h3 className="text-base font-semibold tracking-tight">{title}</h3>}
          {description && <p className="mt-1 text-sm text-muted">{description}</p>}
        </div>
      )}
      <Tabs defaultValue="preview" className="gap-2">
        <TabsList>
          <TabsTrigger value="preview">Önizleme</TabsTrigger>
          <TabsTrigger value="code">Kod</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-0">
          <div
            data-demo-panel
            className={cn(
              "preview-dots flex min-h-44 w-full overflow-x-auto rounded-lg border border-border bg-surface p-6 sm:p-10",
              align === "center" ? "items-center justify-center" : "items-start justify-start",
              panelClassName,
            )}
          >
            <div className={cn("w-full", align === "center" && "flex justify-center")}>{children}</div>
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-0">
          <CodeBlock code={code} filename={filename ?? "demo.tsx"} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

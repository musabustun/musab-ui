import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export default function CollapsibleOpen() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm rounded-lg border border-border bg-surface p-4">
      <CollapsibleTrigger className="cursor-pointer text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">
        Sürüm notları
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2 text-sm text-muted">
        Accordion, Collapsible ve Separator bu sürümle birlikte geldi.
      </CollapsibleContent>
    </Collapsible>
  )
}

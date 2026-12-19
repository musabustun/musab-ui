import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionSingle() {
  return (
    <div className="w-full max-w-md">
      <Accordion type="single" collapsible defaultValue="a">
        <AccordionItem value="a">
          <AccordionTrigger>Kodu kopyalıyor muyum?</AccordionTrigger>
          <AccordionContent>Evet. Dosyalar projene kopyalanır ve tamamen senin olur.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Koyu tema var mı?</AccordionTrigger>
          <AccordionContent>İlk günden. html etiketine data-theme="dark" vermen yeterli.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="c">
          <AccordionTrigger disabled>Devre dışı madde</AccordionTrigger>
          <AccordionContent>Bu içerik açılmaz.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

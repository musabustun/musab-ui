import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionSplitted() {
  return (
    <div className="w-full max-w-md">
      <Accordion type="single" collapsible variant="splitted" defaultValue="a">
        <AccordionItem value="a">
          <AccordionTrigger>Teslimat ne kadar sürer?</AccordionTrigger>
          <AccordionContent>Genellikle 1 ila 3 iş günü içinde kapında.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>İade edebilir miyim?</AccordionTrigger>
          <AccordionContent>14 gün içinde ücretsiz iade edebilirsin.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="c">
          <AccordionTrigger>Fatura nasıl alınır?</AccordionTrigger>
          <AccordionContent>Siparişin ardından e-posta adresine gönderilir.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

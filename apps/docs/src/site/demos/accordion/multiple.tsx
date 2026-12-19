import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function AccordionMultiple() {
  return (
    <div className="w-full max-w-md">
      <Accordion type="multiple" defaultValue={["a", "b"]}>
        <AccordionItem value="a">
          <AccordionTrigger>Genel</AccordionTrigger>
          <AccordionContent>Hesap adı ve dil tercihleri.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Bildirimler</AccordionTrigger>
          <AccordionContent>E-posta ve anlık bildirim ayarları.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="c">
          <AccordionTrigger>Gizlilik</AccordionTrigger>
          <AccordionContent>Veri paylaşımı ve oturum geçmişi.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

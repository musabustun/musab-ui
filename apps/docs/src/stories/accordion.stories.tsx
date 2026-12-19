import type { Meta, StoryObj } from "@storybook/react-vite"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const ITEMS = [
  { value: "a", q: "Kodu kopyalıyor muyum?", a: "Evet. Dosyalar projene kopyalanır ve tamamen senin olur." },
  { value: "b", q: "Koyu tema var mı?", a: "İlk günden. html etiketine data-theme=\"dark\" vermen yeterli." },
  { value: "c", q: "React Native gelecek mi?", a: "Tokenlar düz TypeScript olduğu için evet." },
]

const meta = {
  title: "Gösterim/Accordion",
  component: Accordion,
  argTypes: { variant: { control: "inline-radio", options: ["plain", "splitted"] } },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta

export default meta
type Story = StoryObj

function Items({ disabledLast = false }: { disabledLast?: boolean }) {
  return ITEMS.map((it, i) => (
    <AccordionItem key={it.value} value={it.value}>
      <AccordionTrigger disabled={disabledLast && i === ITEMS.length - 1}>{it.q}</AccordionTrigger>
      <AccordionContent>{it.a}</AccordionContent>
    </AccordionItem>
  ))
}

export const Default: Story = {
  render: () => <Accordion type="single" collapsible defaultValue="a"><Items /></Accordion>,
}

export const Splitted: Story = {
  render: () => <Accordion type="single" collapsible variant="splitted" defaultValue="a"><Items /></Accordion>,
}

export const Multiple: Story = {
  render: () => <Accordion type="multiple" defaultValue={["a", "b"]}><Items /></Accordion>,
}

export const DisabledItem: Story = {
  render: () => <Accordion type="single" collapsible><Items disabledLast /></Accordion>,
}

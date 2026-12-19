import type { Meta, StoryObj } from "@storybook/react-vite"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = {
  title: "Gezinme/Tabs",
  component: Tabs,
  args: { defaultValue: "genel" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Tabs {...args} className="w-96">
      <TabsList>
        <TabsTrigger value="genel">Genel</TabsTrigger>
        <TabsTrigger value="guvenlik">Güvenlik</TabsTrigger>
        <TabsTrigger value="faturalama">Faturalama</TabsTrigger>
      </TabsList>
      <TabsContent value="genel">Genel hesap ayarları.</TabsContent>
      <TabsContent value="guvenlik">Parola ve iki adımlı doğrulama.</TabsContent>
      <TabsContent value="faturalama">Ödeme yöntemleri ve faturalar.</TabsContent>
    </Tabs>
  ),
}

export const WithDisabledTab: Story = {
  render: (args) => (
    <Tabs {...args} className="w-96">
      <TabsList>
        <TabsTrigger value="genel">Genel</TabsTrigger>
        <TabsTrigger value="takim" disabled>Takım</TabsTrigger>
      </TabsList>
      <TabsContent value="genel">Genel hesap ayarları.</TabsContent>
    </Tabs>
  ),
}

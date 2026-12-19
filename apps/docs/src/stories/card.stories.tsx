import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

const meta = {
  title: "Gösterim/Card",
  component: Card,
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Proje özeti</CardTitle>
        <CardDescription>Son güncellemeler ve durum.</CardDescription>
      </CardHeader>
      <CardContent>Tasarım sistemi sakin, yumuşak ve tutarlı.</CardContent>
      <CardFooter>
        <Button size="sm">Aç</Button>
        <Button size="sm" variant="ghost">Kapat</Button>
      </CardFooter>
    </Card>
  ),
}

export const WithForm: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Giriş yap</CardTitle>
        <CardDescription>Hesabına erişmek için bilgilerini gir.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="card-email">E-posta</Label>
          <Input id="card-email" type="email" placeholder="ornek@musabustun.dev" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="card-pass">Parola</Label>
          <Input id="card-pass" type="password" />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Devam et</Button>
      </CardFooter>
    </Card>
  ),
}

export const WithBadge: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Yayın</CardTitle>
          <Badge variant="success">Canlı</Badge>
        </div>
        <CardDescription>ui.musabustun.dev</CardDescription>
      </CardHeader>
    </Card>
  ),
}

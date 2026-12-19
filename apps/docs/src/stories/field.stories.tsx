import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "Formlar/Field",
  component: Field,
  args: { className: "w-72" },
  render: (args) => (
    <Field {...args}>
      <Label htmlFor="email">E-posta</Label>
      <Input id="email" type="email" placeholder="ad@ornek.com" aria-describedby="email-hint" />
      <FieldDescription id="email-hint">Bildirimler bu adrese gelir.</FieldDescription>
    </Field>
  ),
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithError: Story = {
  render: (args) => (
    <Field {...args}>
      <Label htmlFor="username">Kullanıcı adı</Label>
      <Input id="username" defaultValue="ab" aria-invalid="true" aria-describedby="username-error" />
      <FieldError id="username-error">En az 3 karakter olmalı.</FieldError>
    </Field>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <Field {...args}>
      <Label htmlFor="locked">Alan adı</Label>
      <Input id="locked" defaultValue="ui.musabustun.dev" disabled />
      <FieldDescription>Bu alan değiştirilemez.</FieldDescription>
    </Field>
  ),
}

export const Form: Story = {
  render: () => (
    <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field>
        <Label htmlFor="f-name">Ad soyad</Label>
        <Input id="f-name" placeholder="Musab Üstün" />
      </Field>
      <Field>
        <Label htmlFor="f-bio">Hakkında</Label>
        <Textarea id="f-bio" placeholder="Kendinden kısaca bahset" aria-describedby="f-bio-hint" />
        <FieldDescription id="f-bio-hint">En fazla 160 karakter.</FieldDescription>
      </Field>
      <Button type="submit" className="self-start">Kaydet</Button>
    </form>
  ),
}

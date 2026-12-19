import { useState, type ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Kbd } from "@/components/ui/kbd"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, usePagination } from "@/components/ui/pagination"
import { CircularProgress, Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h2>
      {children}
    </section>
  )
}

const USERS = [
  { name: "Ayşe Yılmaz", email: "ayse@ornek.com", role: "Yönetici", status: "Aktif" },
  { name: "Mehmet Demir", email: "mehmet@ornek.com", role: "Editör", status: "Beklemede" },
  { name: "Zeynep Kaya", email: "zeynep@ornek.com", role: "Geliştirici", status: "Aktif" },
  { name: "Can Öztürk", email: "can@ornek.com", role: "Tasarımcı", status: "Pasif" },
] as const

const STATUS_VARIANT = { Aktif: "success", Beklemede: "warning", Pasif: "neutral" } as const

const initials = (name: string) => name.split(" ").map((p) => p[0]).join("")

function AvatarsDemo() {
  return (
    <Section title="Avatar">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar size="sm"><AvatarFallback>AY</AvatarFallback></Avatar>
        <Avatar size="md"><AvatarFallback>MD</AvatarFallback></Avatar>
        <Avatar size="lg" ring><AvatarFallback>ZK</AvatarFallback></Avatar>
        <Avatar>
          <AvatarImage src="/yok.png" alt="Yok" />
          <AvatarFallback>CÖ</AvatarFallback>
        </Avatar>
        <AvatarGroup max={3}>
          {USERS.concat(USERS).map((u, i) => (
            <Avatar key={i}><AvatarFallback>{initials(u.name)}</AvatarFallback></Avatar>
          ))}
        </AvatarGroup>
      </div>
    </Section>
  )
}

function AccordionDemo() {
  const items = (
    <>
      <AccordionItem value="a"><AccordionTrigger>Sipariş nasıl takip edilir?</AccordionTrigger><AccordionContent>Hesabım sayfasındaki Siparişler bölümünden takip edebilirsiniz.</AccordionContent></AccordionItem>
      <AccordionItem value="b"><AccordionTrigger>İade koşulları nelerdir?</AccordionTrigger><AccordionContent>Ürünler 14 gün içinde iade edilebilir.</AccordionContent></AccordionItem>
      <AccordionItem value="c"><AccordionTrigger>Destek ile nasıl iletişime geçerim?</AccordionTrigger><AccordionContent>Canlı destek hattımız her gün açıktır.</AccordionContent></AccordionItem>
    </>
  )
  return (
    <Section title="Accordion">
      <div className="grid gap-6 md:grid-cols-2">
        <Accordion type="single" collapsible variant="plain">{items}</Accordion>
        <Accordion type="multiple" variant="splitted">{items}</Accordion>
      </div>
    </Section>
  )
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false)
  return (
    <Section title="Collapsible ve Ayırıcı">
      <Collapsible open={open} onOpenChange={setOpen} className="space-y-2">
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm">{open ? "Gizle" : "Detayları göster"}</Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="rounded-md bg-surface-2 p-3 text-sm text-muted">Gizli içerik burada.</CollapsibleContent>
      </Collapsible>
      <Separator />
      <div className="flex h-6 items-center gap-3 text-sm">
        <span>Genel</span><Separator orientation="vertical" /><span>Ayarlar</span><Separator orientation="vertical" /><span>Yardım</span>
      </div>
    </Section>
  )
}

function ProgressDemo() {
  return (
    <Section title="Progress">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Progress value={30} label="Yükleme" showValue size="sm" />
          <Progress value={60} color="success" label="Tamamlanma" showValue />
          <Progress value={80} color="warning" size="lg" />
          <Progress value={95} color="danger" />
          <Progress value={null} label="Belirsiz" />
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <CircularProgress value={25} size="sm" showValue />
          <CircularProgress value={60} color="success" showValue />
          <CircularProgress value={85} size="lg" color="warning" showValue />
          <CircularProgress value={40} color="danger" />
          <CircularProgress />
        </div>
      </div>
    </Section>
  )
}

function LoadingDemo() {
  return (
    <Section title="Skeleton ve Spinner">
      <div className="flex items-center gap-4">
        <Skeleton className="size-12 rounded-full" />
        <div className="space-y-2"><Skeleton className="h-4 w-48" /><Skeleton className="h-4 w-32" /></div>
      </div>
      <div className="flex items-center gap-6">
        <Spinner size="sm" /><Spinner size="md" color="primary" /><Spinner size="lg" color="primary" />
      </div>
    </Section>
  )
}

function AlertDemo() {
  const [shown, setShown] = useState(true)
  const variants = ["primary", "success", "warning", "danger", "neutral"] as const
  return (
    <Section title="Alert">
      <div className="grid gap-3 md:grid-cols-2">
        {(["soft", "bordered"] as const).flatMap((appearance) =>
          variants.map((variant) => (
            <Alert key={`${appearance}-${variant}`} variant={variant} appearance={appearance}>
              <AlertTitle>{variant} / {appearance}</AlertTitle>
              <AlertDescription>Bu bir bilgilendirme mesajıdır.</AlertDescription>
            </Alert>
          )),
        )}
      </div>
      {shown ? (
        <Alert variant="danger" onClose={() => setShown(false)}>
          <AlertTitle>Kapatılabilir</AlertTitle>
          <AlertDescription>Sağdaki düğme ile kapatın.</AlertDescription>
        </Alert>
      ) : (
        <Button size="sm" variant="soft" onClick={() => setShown(true)}>Uyarıyı geri getir</Button>
      )}
    </Section>
  )
}

function KbdDemo() {
  return (
    <Section title="Kbd">
      <p className="flex items-center gap-1 text-sm">Komut paleti için <Kbd>⌘</Kbd><Kbd>K</Kbd> tuşlarına basın.</p>
    </Section>
  )
}

function PaginationDemo() {
  const [page, setPage] = useState(5)
  const total = 12
  const items = usePagination({ total, page, siblings: 1 })
  const go = (p: number) => (e: { preventDefault: () => void }) => {
    e.preventDefault()
    setPage(Math.min(total, Math.max(1, p)))
  }
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" disabled={page === 1} onClick={go(page - 1)} /></PaginationItem>
        {items.map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? (
              <PaginationLink href="#" isActive={item === page} onClick={go(item)}>{item}</PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext href="#" disabled={page === total} onClick={go(page + 1)} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function TableDemo() {
  return (
    <Section title="Tablo ve Sayfalama">
      <Table>
        <TableCaption>Kullanıcı listesi</TableCaption>
        <TableHeader>
          <TableRow><TableHead>Kullanıcı</TableHead><TableHead>Rol</TableHead><TableHead>Durum</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          {USERS.map((u, i) => (
            <TableRow key={u.email} data-state={i === 1 ? "selected" : undefined}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar size="sm"><AvatarFallback>{initials(u.name)}</AvatarFallback></Avatar>
                  <div><div className="font-medium">{u.name}</div><div className="text-xs text-muted">{u.email}</div></div>
                </div>
              </TableCell>
              <TableCell>{u.role}</TableCell>
              <TableCell><Badge variant={STATUS_VARIANT[u.status]}>{u.status}</Badge></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <PaginationDemo />
    </Section>
  )
}

function NavDemo() {
  return (
    <Section title="Breadcrumb ve ScrollArea">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#">Ana Sayfa</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink asChild><a href="#">Bileşenler</a></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Tablo</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <ScrollArea className="h-40 w-64 rounded-lg border border-border bg-surface">
        <div className="space-y-2 p-4 text-sm">
          {Array.from({ length: 20 }, (_, i) => <div key={i}>Öğe {i + 1}</div>)}
        </div>
      </ScrollArea>
    </Section>
  )
}

export function DisplayShowcase() {
  return (
    <div className="space-y-10">
      <AvatarsDemo />
      <AccordionDemo />
      <CollapsibleDemo />
      <ProgressDemo />
      <LoadingDemo />
      <AlertDemo />
      <KbdDemo />
      <TableDemo />
      <NavDemo />
    </div>
  )
}

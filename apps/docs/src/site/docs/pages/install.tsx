import { A, Callout, CodeBlock, DocHeader, H2, H3, InlineCode, P, Ul } from "../kit"

const plainUsage = `import "@musabustun/ui/styles.css"
import { Button } from "@musabustun/ui/button"

export default function App() {
  return <Button>Merhaba</Button>
}`

const tailwindCss = `/* app.css */
@import "@musabustun/ui/fonts.css"; /* isteğe bağlı: Google'dan Geist. En üstte olmalı. */
@import "tailwindcss";
@import "@musabustun/ui/theme.css";

/* Tailwind'in component içindeki sınıfları görmesi için.
   Yol, bu stil dosyasına göredir. */
@source "../node_modules/@musabustun/ui/dist";`

const registryUsage = `import { Button } from "@/components/ui/button"

export default function App() {
  return <Button>Merhaba</Button>
}`

const darkTheme = `document.documentElement.dataset.theme = "dark"`

export default function Install() {
  return (
    <>
      <DocHeader title="Kurulum" description="Üç yol var. Projene uyanı seç." />

      <H2>Hangisini seçmeliyim?</H2>
      <Ul>
        <li><strong>npm, Tailwind'siz:</strong> en hızlısı. Tek CSS dosyası, hazır stiller. Kodu değiştirmeyeceksen bunu seç.</li>
        <li><strong>npm, Tailwind v4 ile:</strong> projen zaten Tailwind kullanıyorsa. Tokenlar ve <InlineCode>bg-primary</InlineCode> gibi sınıflar senin sınıflarınla birlikte çalışır.</li>
        <li><strong>CLI:</strong> kodu projene kopyalar. Component senin olur; istediğin gibi değiştirirsin. Güncellemeleri sen yönetirsin.</li>
      </Ul>

      <H2>A) npm, Tailwind'siz</H2>
      <P>Tailwind kurmana gerek yok. Tokenlar, Geist fontu ve component'lerin tüm stilleri tek dosyada gelir.</P>
      <CodeBlock lang="bash" code="npm i @musabustun/ui" />
      <CodeBlock filename="src/App.tsx" code={plainUsage} />
      <P>React 19 gerekir. Tooltip için <InlineCode>TooltipProvider</InlineCode> ile sar, <InlineCode>toast()</InlineCode> için <InlineCode>{"<Toaster />"}</InlineCode> bir kez ekle.</P>

      <H2>B) npm, Tailwind v4 ile</H2>
      <P>Önce paketi kur. Sonra CSS giriş dosyanda temayı içe aktar ve Tailwind'e component'lerin yerini göster.</P>
      <CodeBlock lang="bash" code="npm i @musabustun/ui" />
      <CodeBlock filename="src/app.css" lang="css" code={tailwindCss} />
      <P>
        <InlineCode>theme.css</InlineCode> tokenları Tailwind'e bağlar: <InlineCode>bg-primary</InlineCode>, <InlineCode>bg-surface</InlineCode>, <InlineCode>text-muted</InlineCode>, <InlineCode>rounded-md</InlineCode>, <InlineCode>shadow-sm</InlineCode> ve diğerleri.
      </P>

      <H2>C) CLI (shadcn)</H2>
      <P>
        Component'ler kaynak kod olarak <InlineCode>src/components/ui/</InlineCode> içine gelir. Kod senin olur. Proje Tailwind v4 ve shadcn ile hazırlanmış olmalı.
      </P>
      <H3>1. Projeyi hazırla</H3>
      <CodeBlock lang="bash" code="npx shadcn@latest init --base radix" />
      <P>Component'lerimiz Radix kullanır. <InlineCode>--base radix</InlineCode> vermezsen shadcn Base UI stilini seçer ve kod uyumsuz olur.</P>
      <H3>2. Temayı ekle</H3>
      <CodeBlock lang="bash" code="npx shadcn@latest add https://ui.musabustun.dev/r/musab-theme.json" />
      <P>
        Tema, <InlineCode>--ds-*</InlineCode> değişkenlerini, Tailwind eşlemesini, Geist fontunu ve hareket tanımlarını CSS dosyana yazar.
      </P>
      <Callout tone="warning" title="Dikkat: shadcn'in varsayılan teması ezilir">
        Bizim adlarımız shadcn'inkilerle aynı: <InlineCode>bg-primary</InlineCode>, <InlineCode>border-border</InlineCode>, <InlineCode>text-foreground</InlineCode>, <InlineCode>rounded-md</InlineCode> (12px), <InlineCode>shadow-sm</InlineCode>, <InlineCode>font-sans</InlineCode>.
        Tema bunları kendi değerlerimize bağlar; projedeki shadcn component'leri de yeni görünümü alır. Ayrıca <InlineCode>text-muted</InlineCode> bizde metin rengidir, shadcn'de arka plan. <InlineCode>accent</InlineCode>, <InlineCode>secondary</InlineCode> ve <InlineCode>ring</InlineCode> gibi bizde olmayan adlar shadcn'de kalır.
        Eski görünümü korumak istiyorsan temayı eklemeden önce CSS dosyanın yedeğini al.
      </Callout>
      <H3>3. Component ekle</H3>
      <CodeBlock lang="bash" code="npx shadcn@latest add https://ui.musabustun.dev/r/button.json" />
      <CodeBlock filename="src/App.tsx" code={registryUsage} />
      <P>
        Her component, ihtiyaç duyduğu tema ve diğer component'lerle birlikte gelir. Dialog eklersen Button da eklenir.{" "}
        <InlineCode>cn</InlineCode> yardımcısı için shadcn'in <InlineCode>@/lib/utils</InlineCode> dosyası kullanılır.
      </P>

      <H2>Koyu tema</H2>
      <P>
        <InlineCode>{"<html>"}</InlineCode> elementine <InlineCode>data-theme="dark"</InlineCode> ekle. CLI yolunda <InlineCode>.dark</InlineCode> sınıfı da çalışır. Ayrıntılar için <A to="/docs/tema">Tema</A> sayfasına bak.
      </P>
      <CodeBlock code={darkTheme} />

      <H2>React Native</H2>
      <P>
        Component'ler web içindir. Mobilde yalnızca tokenları kullan: <InlineCode>npm i @musabustun/tokens</InlineCode>. <A to="/docs/react-native">React Native</A> sayfasında örnek var.
      </P>
    </>
  )
}

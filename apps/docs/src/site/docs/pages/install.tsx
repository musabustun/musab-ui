import { A, Callout, CodeBlock, DocHeader, H2, InlineCode, P, Step, Steps } from "../kit"

const viteConfig = `import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
})`

const tsconfig = `{
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  }
}`

const indexCss = `@import "./styles/theme.css";`

const cn = `import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`

const usage = `import { Button } from "@/components/ui/button"

export default function App() {
  return <Button>Merhaba</Button>
}`

export default function Install() {
  return (
    <>
      <DocHeader title="Kurulum" description="Beş adımda boş bir Vite projesinden ilk component'e." />

      <Steps>
        <Step title="Projeyi ve Tailwind'i kur">
          <P>Tailwind CSS v4 ve Vite eklentisi gerekir. Ayrı bir <InlineCode>tailwind.config</InlineCode> dosyası yoktur.</P>
          <CodeBlock lang="bash" code={`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install tailwindcss @tailwindcss/vite`} />
        </Step>

        <Step title="Vite ve TypeScript'i ayarla">
          <P><InlineCode>@/</InlineCode> takma adı <InlineCode>src/</InlineCode> klasörünü gösterir.</P>
          <CodeBlock filename="vite.config.ts" code={viteConfig} />
          <CodeBlock filename="tsconfig.app.json" lang="json" code={tsconfig} />
        </Step>

        <Step title="Tokenları ve temayı kopyala">
          <P>Şu klasör ve dosyaları projene al:</P>
          <CodeBlock lang="bash" code={`src/tokens/          # platform bağımsız TypeScript tokenları
src/styles/tokens.css # tokenlardan üretilir (npm run tokens)
src/styles/theme.css  # --ds-* değişkenlerini Tailwind'e bağlar`} />
          <P>Ardından CSS giriş dosyanda temayı içe aktar. <InlineCode>theme.css</InlineCode> Tailwind'i ve Geist fontunu da getirir.</P>
          <CodeBlock filename="src/index.css" lang="css" code={indexCss} />
        </Step>

        <Step title="cn yardımcısını ekle">
          <CodeBlock lang="bash" code="npm install clsx tailwind-merge class-variance-authority" />
          <CodeBlock filename="src/lib/cn.ts" code={cn} />
        </Step>

        <Step title="Bir component kopyala">
          <P>
            <A to="/components">Component'ler</A> sayfasından bir component seç, Radix bağımlılığını kur ve dosyayı <InlineCode>src/components/ui/</InlineCode> içine koy.
          </P>
          <CodeBlock code={usage} filename="src/App.tsx" />
        </Step>
      </Steps>

      <H2>Koyu tema için</H2>
      <P>
        <InlineCode>{'<html>'}</InlineCode> elementine <InlineCode>data-theme="dark"</InlineCode> ekle. Ayrıntılar için Tema sayfasına bak.
      </P>
      <Callout tone="info" title="İpucu">
        Tokenları değiştirdiysen <InlineCode>npm run tokens</InlineCode> ile <InlineCode>tokens.css</InlineCode> dosyasını yeniden üret.
      </Callout>
    </>
  )
}

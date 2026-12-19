import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { A, InlineCode, P } from "./prose"
import { CodeBlock } from "./CodeBlock"

export const REGISTRY_ORIGIN = "https://ui.musabustun.dev"

/** Rewrites `@/components/ui/<name>` imports in a snippet to the published package entry points. */
export function toPackageImports(code: string) {
  return code.replace(/"@\/components\/ui\/([a-z-]+)"/g, '"@musabustun/ui/$1"')
}

interface InstallTabsProps {
  slug: string
  title: string
  /** Usage snippet; its import from this slug names the exports shown in the npm tab. */
  usage: string
  dependencies: string[]
  requires?: string[]
  source: string
  fileName: string
}

function npmImport(slug: string, title: string, usage: string) {
  const match = usage.match(new RegExp(`import\\s*\\{([^}]+)\\}\\s*from\\s*"@/components/ui/${slug}"`))
  const names = match ? match[1].trim() : title.replace(/\s+/g, "")
  return `import { ${names} } from "@musabustun/ui/${slug}"`
}

/** npm | CLI | Manuel install paths shared by every component page. */
export function InstallTabs({ slug, title, usage, dependencies, requires, source, fileName }: InstallTabsProps) {
  return (
    <Tabs defaultValue="npm" className="not-prose my-6 gap-2">
      <TabsList>
        <TabsTrigger value="npm">npm</TabsTrigger>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manuel</TabsTrigger>
      </TabsList>

      <TabsContent value="npm" className="mt-0">
        <P>
          Paketi kur ve component'i içe aktar. Stil kurulumu için <A to="/docs/kurulum">Kurulum</A> sayfasına bak.
        </P>
        <CodeBlock lang="bash" code="npm i @musabustun/ui" />
        <CodeBlock code={npmImport(slug, title, usage)} />
      </TabsContent>

      <TabsContent value="cli" className="mt-0">
        <P>
          Component'i kaynak kodu olarak projene ekler. Proje <InlineCode>npx shadcn@latest init --base radix</InlineCode> ile
          hazırlanmış olmalı; ilk kez ekliyorsan önce <A to="/docs/kurulum">temayı kur</A>. Gerekli paketleri ve bağlı component'leri de ekler.
        </P>
        <CodeBlock lang="bash" code={`npx shadcn@latest add ${REGISTRY_ORIGIN}/r/${slug}.json`} />
      </TabsContent>

      <TabsContent value="manual" className="mt-0">
        <P>Paketleri kur, sonra dosyayı kopyala. Kod artık senin.</P>
        <CodeBlock lang="bash" code={`npm install ${dependencies.join(" ")}`} />
        <P>
          <InlineCode>{fileName}</InlineCode> dosyasını <InlineCode>src/components/ui/</InlineCode> klasörüne kopyala.
          {requires && requires.length > 0 && (
            <> Şu dosyalar da gerekli: {requires.map((r, i) => <span key={r}>{i > 0 && ", "}<InlineCode>{r}</InlineCode></span>)}.</>
          )}{" "}
          <InlineCode>cn</InlineCode> yardımcısı için <InlineCode>src/lib/cn.ts</InlineCode> dosyası gerekir.
        </P>
        <CodeBlock code={source} filename={`src/components/ui/${fileName}`} />
      </TabsContent>
    </Tabs>
  )
}

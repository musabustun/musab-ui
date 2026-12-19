import { A, Callout, CodeBlock, DocHeader, H2, H3, InlineCode, P } from "../kit"

const html = `<html lang="tr" data-theme="dark">`

const script = `<script>
  (function () {
    var p = localStorage.getItem("theme") || "system";
    var dark = p === "dark" || (p === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  })();
</script>`

const hook = `export function setTheme(next: "light" | "dark") {
  document.documentElement.dataset.theme = next
  localStorage.setItem("theme", next)
}`

const primitive = `// src/tokens/primitives.ts
export const blue = {
  500: "#006fee", // <- primary
  600: "#005bc4", // hover
  // …
}`

const semantic = `// src/tokens/semantic.ts
primary: blue[500],
"primary-hover": blue[600],
"primary-soft": blue[50],
"primary-soft-foreground": blue[700],`

const override = `:root {
  --ds-primary: #7c3aed;
  --ds-primary-hover: #6d28d9;
}`

export default function Theming() {
  return (
    <>
      <DocHeader title="Tema" description="Açık ve koyu tema aynı component'lerle çalışır. Tek bir öznitelik yeter." />

      <H2>Koyu tema</H2>
      <P>Tema, <InlineCode>html</InlineCode> elementindeki <InlineCode>data-theme</InlineCode> özniteliğiyle seçilir. Component'ler yalnızca semantic CSS değişkenlerini okur; tema değişince değerler değişir.</P>
      <CodeBlock lang="html" code={html} />
      <P>Tailwind'de <InlineCode>dark:</InlineCode> varyantı da aynı öznitelikle çalışır.</P>

      <H3>Yanıp sönmeyi önle</H3>
      <P>Sayfa boyanmadan önce temayı ayarlayan küçük bir betik ekle. Bu site de aynısını kullanır.</P>
      <CodeBlock lang="html" filename="index.html" code={script} />
      <P>Seçimi değiştirmek için özniteliği güncelle ve tercihini sakla:</P>
      <CodeBlock code={hook} />

      <H2>Tokenları özelleştir</H2>
      <P>İki katman vardır: primitive ölçekler (<InlineCode>blue.500</InlineCode>) ve semantic tokenlar (<InlineCode>primary</InlineCode>). Component'ler yalnızca semantic olanları kullanır.</P>

      <H3>Primary rengi tek yerden değiştir</H3>
      <P>Marka rengini değiştirmek için <InlineCode>primitives.ts</InlineCode> içindeki ölçeği ya da <InlineCode>semantic.ts</InlineCode> eşlemesini güncelle, sonra <InlineCode>npm run tokens</InlineCode> çalıştır.</P>
      <CodeBlock filename="primitives.ts" code={primitive} />
      <CodeBlock filename="semantic.ts" code={semantic} />

      <Callout title="Hızlı deneme">
        Üretilen CSS'i elle düzenlemek yerine denemeyi tarayıcıda yap: <InlineCode>:root</InlineCode> altında <InlineCode>--ds-primary</InlineCode> değerini geçersiz kıl.
      </Callout>
      <CodeBlock lang="css" code={override} />

      <H2>Devamı</H2>
      <P>Renklerin tam listesi için <A to="/docs/temeller/renkler">Renkler</A> sayfasına bak.</P>
    </>
  )
}

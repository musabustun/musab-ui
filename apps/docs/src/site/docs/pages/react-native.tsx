import { A, Callout, CodeBlock, DocHeader, H2, InlineCode, P, Ul } from "../kit"

const sample = `import { lightTheme, radius, spacing } from "@/tokens"

const styles = StyleSheet.create({
  button: {
    backgroundColor: lightTheme.color.primary,
    borderRadius: radius.md,
    paddingHorizontal: spacing[4],
    height: 40,
  },
})`

export default function ReactNativePage() {
  return (
    <>
      <DocHeader title="React Native" description="Tokenlar düz TypeScript. Aynı dosyalar mobilde de kullanılacak." status="beta" />
      <Callout tone="warning" title="Yol haritası">
        React Native component'leri henüz yok. Bu sayfa, tokenların bugün nasıl paylaşılabileceğini anlatır.
      </Callout>

      <H2>Neden mümkün</H2>
      <P>
        <InlineCode>src/tokens/</InlineCode> içinde DOM, CSS ya da React yok. Renkler hex, boyutlar sayı, gölgeler nesne. Bu yüzden Metro de Vite de aynı dosyaları içe aktarabilir.
      </P>
      <CodeBlock code={sample} filename="Button.native.tsx" />

      <H2>Plan</H2>
      <Ul>
        <li>Tokenları ortak bir pakete taşı (monorepo).</li>
        <li>Gölgeleri React Native'in <InlineCode>shadow*</InlineCode> ve <InlineCode>elevation</InlineCode> özelliklerine çeviren küçük bir yardımcı ekle.</li>
        <li>Önce Button, Input, Switch ve Card için yerel karşılıkları yaz.</li>
      </Ul>
      <P>Şimdilik <A to="/docs/temeller/renkler">tokenları incele</A>.</P>
    </>
  )
}

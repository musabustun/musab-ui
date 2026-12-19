import { A, Callout, CodeBlock, DocHeader, H2, InlineCode, P, Ul } from "../kit"

const install = "npm i @musabustun/tokens"

const sample = `import { StyleSheet } from "react-native"
import { lightTheme, radius, spacing } from "@musabustun/tokens"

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
        React Native component'leri henüz yok. Bugün yalnızca tokenlar paylaşılır.
      </Callout>

      <H2>Kurulum</H2>
      <CodeBlock lang="bash" code={install} />

      <H2>Neden mümkün</H2>
      <P>
        <InlineCode>@musabustun/tokens</InlineCode> içinde DOM, CSS ya da React yok. Renkler hex, boyutlar sayı, gölgeler nesne. Bu yüzden Metro de Vite de aynı dosyaları içe aktarabilir.
      </P>
      <CodeBlock code={sample} filename="Button.native.tsx" />

      <H2>Plan</H2>
      <Ul>
        <li>Gölgeleri React Native'in <InlineCode>shadow*</InlineCode> ve <InlineCode>elevation</InlineCode> özelliklerine çeviren küçük bir yardımcı ekle.</li>
        <li>Önce Button, Input, Switch ve Card için yerel karşılıkları yaz.</li>
      </Ul>
      <P>Şimdilik <A to="/docs/temeller/renkler">tokenları incele</A>.</P>
    </>
  )
}

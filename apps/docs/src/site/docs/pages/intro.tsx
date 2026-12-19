import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { A, Callout, DocHeader, H2, InlineCode, P, Strong, Ul } from "../kit"

export default function Intro() {
  return (
    <>
      <DocHeader title="Giriş" description="Musab UI, yumuşak ve net görünen, kendi projene kopyalayıp sahiplendiğin React component'leridir." />
      <P>
        Bu bir npm paketi değil. Her component tek bir dosya: kopyala, projene koy, istediğin gibi değiştir. Güncelleme dayatılmaz, sürpriz kırılma olmaz.
      </P>
      <div className="my-6 flex flex-wrap gap-3">
        <Button asChild><Link to="/docs/kurulum">Kuruluma başla</Link></Button>
        <Button asChild variant="outline"><Link to="/components">Component'lere göz at</Link></Button>
      </div>

      <H2>Nasıl çalışır</H2>
      <P>
        Yapı shadcn/ui'dan, his HeroUI'dan gelir. Component'ler <A to="https://www.radix-ui.com/primitives">Radix</A> primitive'leri üzerine kurulur, varyantlar <InlineCode>cva</InlineCode> ile tanımlanır, sınıflar <InlineCode>cn()</InlineCode> ile birleşir.
      </P>
      <Ul>
        <li><Strong>Tokenlar</Strong> düz TypeScript dosyalarıdır. Web'de CSS değişkenine, ileride React Native'de doğrudan değere dönüşür.</li>
        <li><Strong>Component'ler</Strong> yalnızca semantic tokenları kullanır. Sabit renk ya da boyut yoktur.</li>
        <li><Strong>Tema</Strong> <InlineCode>data-theme</InlineCode> özniteliğiyle değişir. Açık ve koyu tema ilk günden vardır.</li>
      </Ul>

      <H2>Tasarım ilkeleri</H2>
      <Ul>
        <li><Strong>Yumuşak:</Strong> 12 piksellik düğmeler, 20 piksellik kartlar, 24 piksellik pencereler.</li>
        <li><Strong>Net:</Strong> mavi bir primary, serin gri nötrler, ince kenarlıklar ve geniş, hafif gölgeler.</li>
        <li><Strong>Sakin:</Strong> hareket kısadır: 150 ms etkileşim, 200 ms katman. Basınca hafifçe küçülür.</li>
        <li><Strong>Erişilebilir:</Strong> görünür odak halkası, klavye desteği ve AA kontrast.</li>
      </Ul>

      <Callout title="Bu site de aynı kütüphaneyle yapıldı">
        Gördüğün her düğme, kart ve sekme burada anlatılan component'lerdir. Site kütüphanenin ilk kullanıcısıdır.
      </Callout>

      <H2>Nereden başlamalı</H2>
      <Ul>
        <li><A to="/docs/kurulum">Kurulum</A>: Vite ve Tailwind v4 ile projeni hazırla.</li>
        <li><A to="/docs/tema">Tema</A>: açık/koyu tema ve token özelleştirme.</li>
        <li><A to="/docs/temeller/renkler">Temeller</A>: renk, tipografi, radius, gölge ve hareket.</li>
        <li><A to="/components">Component'ler</A>: canlı örnekler, kod ve API.</li>
      </Ul>
    </>
  )
}

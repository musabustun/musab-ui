import type { ReactNode } from "react"
import { registry } from "../../registry"
import { CodeBlock } from "./CodeBlock"
import { DocHeader } from "./DocHeader"
import { PropsTable, type PropRow } from "./PropsTable"
import { H2, H3, InlineCode, P, Ul } from "./prose"

export interface ApiSection {
  /** Sub-heading, usually the exported component name. Omit for a single table. */
  title?: string
  note?: ReactNode
  rows: readonly PropRow[]
}

export interface ComponentDocProps {
  /** Registry slug. Title and description come from the registry so they never drift. */
  slug: string
  /** Storybook story id, e.g. "button--docs". */
  storyId?: string
  badges?: string[]
  /** The main <ComponentPreview>. */
  hero: ReactNode
  /** npm packages the component imports. */
  dependencies: string[]
  /** Other library files this component imports (e.g. "button.tsx"). */
  requires?: string[]
  /** Raw component source (import with `?raw`) and its file name. */
  source: string
  fileName: string
  /** Minimal usage snippet. */
  usage: string
  /** <ComponentPreview> blocks, one per variant group / size / state. */
  examples: ReactNode
  /** Accessibility notes, one per list item. */
  a11y: ReactNode[]
  api: readonly ApiSection[]
}

/** Shared skeleton for every component page: header, install, usage, examples, a11y, API. */
export function ComponentDoc(props: ComponentDocProps) {
  const entry = registry.find((e) => e.slug === props.slug)
  if (!entry) throw new Error(`ComponentDoc: "${props.slug}" is not in the registry`)
  const install = `npm install ${props.dependencies.join(" ")}`

  return (
    <>
      <DocHeader title={entry.title} description={entry.description} status={entry.status} storyId={props.storyId} badges={props.badges} />
      {props.hero}

      <H2>Kurulum</H2>
      <P>Paketleri kur, sonra dosyayı kopyala. Kod artık senin.</P>
      <CodeBlock lang="bash" code={install} />
      <P>
        <InlineCode>{props.fileName}</InlineCode> dosyasını <InlineCode>src/components/ui/</InlineCode> klasörüne kopyala.
        {props.requires && props.requires.length > 0 && (
          <> Şu dosyalar da gerekli: {props.requires.map((r, i) => <span key={r}>{i > 0 && ", "}<InlineCode>{r}</InlineCode></span>)}.</>
        )}{" "}
        <InlineCode>cn</InlineCode> yardımcısı için <InlineCode>src/lib/cn.ts</InlineCode> dosyası gerekir.
      </P>
      <CodeBlock code={props.source} filename={`src/components/ui/${props.fileName}`} />

      <H2>Kullanım</H2>
      <CodeBlock code={props.usage} />

      <H2>Örnekler</H2>
      {props.examples}

      <H2>Erişilebilirlik</H2>
      <Ul>{props.a11y.map((item, i) => <li key={i}>{item}</li>)}</Ul>

      <H2>API</H2>
      {props.api.map((section, i) => (
        <div key={section.title ?? i}>
          {section.title && <H3><InlineCode className="text-base">{section.title}</InlineCode></H3>}
          {section.note && <P>{section.note}</P>}
          <PropsTable rows={section.rows} />
        </div>
      ))}
    </>
  )
}

import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "../docs/kit/CodeBlock"
import { ArrowRightIcon } from "../icons"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-glow absolute inset-x-0 top-0 -z-10 h-[32rem]" />
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-24">
        <Link to="/docs/temeller/renkler" className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
          <Badge variant="primary" className="h-7 gap-1.5 px-3 text-[13px]">
            Geist, Radix ve Tailwind v4 ile
            <ArrowRightIcon className="size-3" />
          </Badge>
        </Link>
        <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tighter text-balance sm:text-7xl">
          Yumuşak, net, sade React component'leri.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-muted">
          Kopyala, yapıştır, sahiplen. Radix üzerine kurulu, erişilebilir ve açık ile koyu temada kusursuz görünen bir arayüz seti.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link to="/docs/kurulum">Başla</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/components">Component'leri gör</Link></Button>
        </div>
        <div className="mt-10 w-full max-w-lg text-left">
          <CodeBlock lang="bash" code="npm i @radix-ui/react-slot class-variance-authority clsx tailwind-merge" />
        </div>
      </div>
    </section>
  )
}

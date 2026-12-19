import { useEffect } from "react"
import { SITE_NAME } from "../config"
import { Bento } from "./Bento"
import { Hero } from "./Hero"
import { Why } from "./Why"

export default function Landing() {
  useEffect(() => {
    document.title = `${SITE_NAME} — Yumuşak, net, sade React component'leri`
  }, [])
  return (
    <main id="content">
      <Hero />
      <Bento />
      <Why />
    </main>
  )
}

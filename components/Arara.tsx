"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Media from "./Media"
import { allProducts, brl, poster } from "@/data/catalog"
import { useCart } from "./Cart"

// Destaques da vitrine: peças de várias categorias.
const PICKS = ["colar-riviere", "brinco-flor-safira", "anel-solitario", "pulseira-tennis", "colar-coracao-zirconias", "argolas-chuva-cristais", "pingentes-moissanite", "pulseiras-perolas-cristais", "colar-medalhas", "brinco-turmalina"]

// "Na vitrine": a seção fica fixa e a arara corre na horizontal com o scroll.
// As peças balançam nos cabides conforme a velocidade da rolagem.
export default function Arara() {
  const root = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const { add } = useCart()
  const items = PICKS.map((id) => allProducts.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const mm = gsap.matchMedia()
    mm.add("(min-width: 800px)", () => {
      const dist = () => Math.max(0, rail.current!.scrollWidth - window.innerWidth + 80)
      const sway = gsap.quickTo(".hang-in", "rotation", { duration: 0.6, ease: "power3" })
      gsap.set(".hang-in", { transformOrigin: "50% 0" })
      gsap.to(rail.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => { sway(gsap.utils.clamp(-5, 5, s.getVelocity() / -450)); gsap.delayedCall(0.12, () => sway(0)) },
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="vitrine" ref={root} className="arara">
      <h2>Na vitrine</h2>
      <p className="lead">Peças selecionadas, uma a uma, para brilhar em você.</p>
      <div className="rack">
        <div className="bar" />
        <div className="rail" ref={rail}>
          {items.map((p) => (
            <button key={p.id} className="hang" data-cursor="Adicionar" onClick={() => add(p.id)} aria-label={`Adicionar ${p.name} à sacola`}>
              <div className="hang-in">
                <i aria-hidden />
                <Media src={p.imgs[0]} video={p.video} poster={p.video ? poster(p.video) : undefined} label={p.name} className="hang-img" />
                <h3>{p.name}</h3>
                <span>{brl(p.price)}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

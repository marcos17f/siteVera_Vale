"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { byId, cover } from "@/data/catalog"

// Peças em destaque, em arco, que deslizam de lado enquanto o hero sai da tela. Parada e rolável com movimento reduzido.
const DESTAQUES = ["colar-riviere", "brinco-flor-safira", "anel-solitario", "pulseira-tennis", "colar-coracao-zirconias", "argolas-chuva-cristais", "pingentes-moissanite", "brinco-turmalina"]

export default function HeroFita() {
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current!.scrollWidth - box.current!.clientWidth)
      gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: box.current!.closest(".hero"), start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      })
    }, box)
    return () => ctx.revert()
  }, [])

  return (
    <div className="fita" ref={box}>
      <div className="fita-track" ref={track}>
        {/* a 2ª volta existe só para a fita ter distância a percorrer; fica fora do teclado e do leitor de tela */}
        {[...DESTAQUES, ...DESTAQUES].map((id, i) => {
          const p = byId(id)
          const copia = i >= DESTAQUES.length
          return (
            <a key={i} href="#pecas" data-cursor="Ver" className={copia ? "fita-dup" : undefined} aria-label={`Ver ${p.name}`} aria-hidden={copia || undefined} tabIndex={copia ? -1 : undefined}>
              <img src={cover(p)} alt="" loading="eager" draggable={false} />
            </a>
          )
        })}
      </div>
    </div>
  )
}

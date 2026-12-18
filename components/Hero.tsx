"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Media from "./Media"
import HeroFita from "./HeroFita"
import { heroVideo, poster } from "@/data/catalog"

// Abertura: vídeo macro em tela cheia, título central que sobe letra por letra e uma fita de peças que anda com o scroll.
// Sob movimento reduzido nada anima e o vídeo fica no pôster (Media).
export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.from(".hero-char", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.04, delay: 0.2 })
      gsap.from(".hero-fade", { opacity: 0, y: 16, duration: 0.9, delay: 0.9, stagger: 0.12 })
      gsap.to(".hero-media", { yPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const line = (t: string) => (
    <span className="hero-line">
      {[...t].map((c, i) => <span key={i} className="hero-char">{c === " " ? " " : c}</span>)}
    </span>
  )

  return (
    <section id="topo" ref={root} className="hero" data-tone="dark">
      <div className="hero-media" aria-hidden>
        <Media video={heroVideo} poster={poster(heroVideo)} label="Joias Vera Vale" eager />
      </div>
      <div className="hero-shade" />
      <div className="hero-center">
        <small className="hero-fade">Vera Vale semijoias</small>
        <h1 aria-label="Prata 925, moissanite e pedras naturais">{line("Prata 925")}</h1>
        <p className="hero-sub hero-fade">Moissanite · pedras naturais</p>
        <a className="pill hero-fade" data-cursor="Ver" href="#pecas">Ver as peças →</a>
      </div>
      <HeroFita />
    </section>
  )
}

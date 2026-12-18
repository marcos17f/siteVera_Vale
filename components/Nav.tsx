"use client"

import DockNav, { type DockTab } from "./DockNav"
import { waLink } from "@/data/catalog"
import { useCart } from "./Cart"

const m = (p: string) => `/media/pecas/${p}.jpg`
const TABS: DockTab[] = [
  {
    label: "Categorias",
    panel: {
      type: "split",
      items: [
        { title: "Colares", desc: "Do delicado ao rivière", href: "#categorias", img: m("colar-riviere") },
        { title: "Brincos", desc: "Ear cuffs, argolas e solitários", href: "#categorias", img: m("brinco-flor-safira") },
        { title: "Anéis", desc: "Solitários e alianças", href: "#categorias", img: m("anel-solitario") },
        { title: "Pulseiras", desc: "Tennis, pérolas e camadas", href: "#categorias", img: m("pulseira-tennis") },
      ],
    },
  },
  {
    label: "Coleção",
    panel: {
      type: "cards",
      items: [
        { title: "Conjuntos", desc: "Combinações prontas", href: "#looks", img: m("colar-flores-coloridas") },
        { title: "Vitrine", desc: "Tudo em um só lugar", href: "#vitrine", img: m("colar-coracao-zirconias") },
        { title: "Peças", desc: "Escolha a sua", href: "#pecas", img: m("pingentes-moissanite") },
      ],
    },
  },
  { label: "Cuidados", href: "#cuidados" },
]

export default function Nav() {
  const { count, open } = useCart()
  return (
    <DockNav
      brand={{ label: "Vera Vale", href: "#topo" }}
      tabs={TABS}
      extra={<button type="button" className="dk-extra" onClick={open} aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}>Sacola<span>{count}</span></button>}
      cta={{ label: "WhatsApp", href: waLink("Olá! Vim pelo site da Vera Vale e quero ver as peças."), external: true }}
    />
  )
}

import Arara from "@/components/Arara"
import Atendimento from "@/components/Atendimento"
import Campanha from "@/components/Campanha"
import Categorias from "@/components/Categorias"
import Cuidados from "@/components/Cuidados"
import Cursor from "@/components/Cursor"
import Depoimentos from "@/components/Depoimentos"
import Duvidas from "@/components/Duvidas"
import ElasUsam from "@/components/ElasUsam"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Looks from "@/components/Looks"
import Manifesto from "@/components/Manifesto"
import Marquee from "@/components/Marquee"
import Moissanite from "@/components/Moissanite"
import Nav from "@/components/Nav"
import Pecas from "@/components/Pecas"
import RefreshScroll from "@/components/RefreshScroll"
import WhatsAppChat from "@/components/WhatsAppChat"
import { CartProvider } from "@/components/Cart"

const FRASES = ["Prata 925", "Moissanite", "Pedras naturais", "Envio para todo o Brasil"]

export default function Home() {
  return (
    <CartProvider>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee items={FRASES} />
        <Categorias />
        <Manifesto />
        <Looks />
        <Campanha />
        <Arara />
        <Pecas />
        <ElasUsam />
        <Depoimentos />
        <Moissanite />
        <Cuidados />
        <Duvidas />
        <Atendimento />
      </main>
      <Footer />
      <WhatsAppChat />
      <RefreshScroll />
    </CartProvider>
  )
}

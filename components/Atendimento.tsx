import { ATENDIMENTO } from "@/data/conteudo"
import { INSTAGRAM, LOJA_ONLINE, waLink } from "@/data/catalog"

export default function Atendimento() {
  return (
    <section id="atendimento" className="atend stripes" aria-labelledby="atend-h">
      <h2 id="atend-h">Fale<br />com a gente</h2>
      <p>{ATENDIMENTO.texto}</p>
      <div className="atend-links">
        <a className="pill dark" data-cursor="Falar" href={waLink("Olá! Vim pelo site da Vera Vale e quero atendimento.")} target="_blank" rel="noopener noreferrer">Falar no WhatsApp →</a>
        <a className="pill ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@veravalesemijoias</a>
        <a className="pill ghost" href={LOJA_ONLINE} target="_blank" rel="noopener noreferrer">Loja on-line ↗</a>
      </div>
    </section>
  )
}

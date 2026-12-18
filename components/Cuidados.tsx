import { cuidados } from "@/data/conteudo"

// Dicas dos posts "Como cuidar das suas joias" da própria loja (ver data/conteudo.ts).
export default function Cuidados() {
  return (
    <section id="cuidados" className="care stripes" aria-labelledby="care-h">
      <h2 id="care-h">Cuidados<br />com as joias</h2>
      <ol className="care-grid">
        {cuidados.map((c, i) => (
          <li key={c.titulo}>
            <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
            <h3>{c.titulo}</h3>
            <p>{c.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

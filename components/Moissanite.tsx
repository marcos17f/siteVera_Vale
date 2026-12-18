import { moissanite } from "@/data/conteudo"

// Texto do carrossel "O que é moissanite?" da própria loja, resumido (ver data/conteudo.ts).
export default function Moissanite() {
  return (
    <section id="moissanite" className="moiss" aria-labelledby="moiss-h" data-tone="dark">
      <div className="moiss-head">
        <h2 id="moiss-h">O que é<br />moissanite?</h2>
        <p>{moissanite.intro}</p>
      </div>
      <ul className="moiss-list">
        {moissanite.pontos.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  )
}

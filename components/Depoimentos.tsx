import { depoimentos } from "@/data/conteudo"

// Só texto real e autorizado (nunca prints de conversa). Sem itens em data/conteudo.ts, a seção não aparece.
export default function Depoimentos() {
  if (depoimentos.length === 0) return null
  return (
    <section id="depoimentos" className="dep" aria-labelledby="dep-h">
      <h2 id="dep-h">Depoimentos</h2>
      <ul>
        {depoimentos.map((d) => (
          <li key={d.texto}>
            <blockquote>{d.texto}</blockquote>
            <p>{d.autora}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

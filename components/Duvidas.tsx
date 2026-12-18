import { faq } from "@/data/conteudo"

// <details>/<summary> nativos: abrem e fecham pelo teclado e o leitor de tela anuncia o estado sem JS.
export default function Duvidas() {
  return (
    <section id="duvidas" className="faq" aria-labelledby="faq-h">
      <h2 id="faq-h">Dúvidas</h2>
      <div className="faq-list">
        {faq.map((f) => (
          <details key={f.pergunta}>
            <summary>{f.pergunta}</summary>
            <p>{f.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

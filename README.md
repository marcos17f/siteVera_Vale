# Site Vera Vale Semijoias

Vitrine da Vera Vale (@veravalesemijoias): joias em prata 925, moissanite e pedras naturais.
O pedido é finalizado pelo WhatsApp da loja: o site monta a mensagem e o pagamento e o frete
são combinados na conversa. Não há backend nem pagamento no site. A loja on-line atual
(`bit.ly/Veravalesemijoias`) continua existindo à parte.

Next.js (App Router) + TypeScript + GSAP.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3600
npm test         # sacola, mensagem do WhatsApp, catálogo, conteúdo e "nenhuma marca de outro site"
npm run build
```

## Estrutura da página

Hero (vídeo macro em tela cheia, título "Prata 925" e fita de peças que anda no scroll) → faixa de
frases → Categorias → Manifesto → "Monte seu conjunto" → Coleção em fotos → Na vitrine → Peças →
Elas usam → Depoimentos (só aparece com texto real) → O que é moissanite → Cuidados → Dúvidas →
Atendimento → Rodapé. Menu flutuante de vidro, cursor e chat de WhatsApp em todas. Os efeitos
respeitam `prefers-reduced-motion`.

## Onde trocar as informações

| O quê | Onde |
|---|---|
| WhatsApp, Instagram, link da loja on-line | `data/catalog.ts` (topo do arquivo) |
| Peças, preços, aros/medidas, conjuntos | `data/catalog.ts` |
| Cuidados, moissanite, dúvidas, depoimentos, atendimento | `data/conteudo.ts` |
| Fotos e vídeo do hero | `public/media/` |
| Cores e fontes | `app/globals.css` (variáveis no topo) e `app/layout.tsx` |
| Texto do manifesto | `components/Manifesto.tsx` |

O número do WhatsApp deve ter DDI + DDD, só dígitos (ex.: `5589999999999`).
Aro/medida de uma peça: `sizes: "Aro 14/Aro 16"` ou `"16 cm/18 cm"`; sem `sizes`, a peça entra direto na sacola.
Um conjunto é `pieces: ["id-1", "id-2"]` em `looks`.

### Mídia

`scripts/midia.py` otimiza as fotos e o vídeo escolhidos da pasta baixada do Instagram
(`Downloads\veravalesemijoias`, que não vai para o repositório) para `public/media`. A escolha está em
`scripts/midia.json` (nomes dos arquivos). Precisa de Pillow e ffmpeg.

## Pendências antes de publicar

- **WhatsApp real da loja**: o número em `data/catalog.ts` é um exemplo.
- **Preços reais e aros/medidas**: os de `data/catalog.ts` são de exemplo.
- **Cuidados, moissanite e dúvidas**: vêm dos posts da própria loja, resumidos; a loja confirma.
- **Depoimentos**: `data/conteudo.ts` está vazio de propósito (a seção só aparece com texto real
  e autorizado; nunca prints de conversas).
- **Manifesto**: texto provisório, a loja revisa.
- **Autorização** de uso das fotos e do vídeo e das pessoas que aparecem neles.
- Domínio.

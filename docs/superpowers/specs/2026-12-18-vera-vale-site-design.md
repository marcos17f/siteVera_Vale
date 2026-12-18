# Site Vera Vale Semijoias — Design

Joalheria on-line (@veravalesemijoias, ~55,5 mil seguidores, 1.206 posts): joias em
prata 925, moissanite e pedras naturais. Bio: "loja on-line", "somente varejo",
"envio para todo o Brasil", link `bit.ly/Veravalesemijoias`. Destaques: Moissanite,
Elas usam, Depoimentos/Feedback, Dúvidas, Cuidados. Fonte: perfil em 18/12/2026.

## Objetivo
Vitrine premium com catálogo e sacola. A compra termina no WhatsApp da loja: o site
monta o pedido; pagamento e frete são combinados na conversa. Sem gateway, sem backend,
sem estoque em tempo real. A loja on-line atual continua existindo à parte.

## Base
Copiar o projeto-base (branch `main`) para
`Desktop\vera-vale-site`, repositório novo e independente. Reaproveitar: lógica testada
da sacola (`lib/cart.ts`, `lib/whatsapp.ts`, `lib/storage.ts`, `lib/sacola.ts`), contrato
`data/catalog.ts`, DockNav (menu de vidro), WhatsAppChat, Cursor, Media, Marquee, Footer,
Categorias, Manifesto, Looks, Campanha, Arara, Pecas, ElasUsam e o teste anti-vazamento
de marca. Trocar marca, mídia, textos, cores e dados. Nada de dos sites-base
(nome, textos, links, telefone) no resultado.

## Identidade
Joia fina e editorial. Paleta (da logo e das fotos): marfim `#f4efe8` (fundo), greige
`#b9aa9a`, café-expresso `#2b211c` (texto/seções escuras), conhaque `#9a6b45` (couro das
bandejas, detalhes). Serifada nos títulos (Cormorant Garamond) e sans leve no corpo.
Listras verticais do fundo mantidas, em tom marfim. Logo: "VERA VALE" em texto
(wordmark), sem imagem de terceiros.

## Hero (formato novo, não repetir o mosaico de 4 colunas)
Um vídeo macro em tela cheia (brilho das pedras), título gigante centralizado e uma
fileira de peças em destaque que desliza com o scroll. Poster estático, vídeo sem áudio,
parado com `prefers-reduced-motion`.

## Seções (ordem)
1. Hero
2. Marquee: "Prata 925 · Moissanite · Pedras naturais · Envio para todo o Brasil"
3. Categorias gigantes: Colares, Brincos, Anéis, Pulseiras, Moissanite (filtram Peças)
4. Manifesto (texto escuro com reveal no scroll; copy provisória)
5. "Monte seu conjunto": looks de 2+ peças (ex.: colar + brincos) com "Adicionar o conjunto"
6. Galeria horizontal em fotos
7. Na vitrine: peças fixas no scroll, rolagem horizontal
8. Peças: grade com filtro por categoria, tamanho/medida quando houver, "Adicionar à sacola"
9. Elas usam (fotos de clientes) e Depoimentos (somente texto, sem prints de conversas)
10. Cuidados com a prata e a moissanite
11. Dúvidas (perguntas frequentes)
12. Atendimento (WhatsApp, Instagram, link da loja on-line) no lugar de "Visite a loja"
13. Rodapé

Fora de escopo: Provadores, mapa, horário de loja física (é on-line), Cartão Presente
(não consta no perfil; pode entrar depois), pagamento, CMS, estoque em tempo real.

## Carrinho
Mesma lógica do site-base: linhas por `id + tamanho`, soma quantidade, persistência
`localStorage` em try/catch (chave `vera:sacola`), mensagem pronta para `wa.me`. Joias
sem variação (sem tamanho) entram direto. Anéis e pulseiras têm "aro/tamanho" a escolher
na sacola. Finalizar fica travado até todas as variações serem escolhidas.

## Catálogo
Peças reais das fotos (colares, brincos, anéis, pulseiras; moissanite), nomes descritivos
a partir da foto, preços de EXEMPLO claramente marcados em `data/catalog.ts`. Categorias:
colares, brincos, aneis, pulseiras, moissanite.

## Mídia
Da pasta `Downloads\veravalesemijoias` (96 fotos, 9 vídeos, 224 MB): curadoria com contact
sheets, descartar fotos com texto/preço/print de conversa, otimizar para `public/media`
(fotos ≤1200 px JPEG q80; vídeos 720p, sem áudio, ≤12 s). Script `scripts/midia.py` com a
seleção em JSON, pasta bruta fora do repositório.

## Conteúdo provisório (a loja revisa)
Manifesto, Cuidados, Dúvidas, Depoimentos em texto e Atendimento. Nada de garantia,
prazo ou política inventados como fato: texto genérico e marcado como provisório.

## Requisitos
- `prefers-reduced-motion` respeitado; mobile primeiro, sem scroll horizontal a 390 px.
- Acessibilidade: menu e sacola com foco preso/`inert`, controles com teclado e `aria`.
- JS inicial ≤ ~250 kB gzip; vídeos com poster; imagens com `alt`.
- Testes (Vitest): sacola, mensagem do WhatsApp, storage, catálogo (integridade de ids e
  mídia no disco), marca (nenhum rastro de sites-base, locais e telefones deles).
- Sem menção a ferramentas de IA em commits ou arquivos do repositório.

## Pendências (dados que não temos)
WhatsApp real, preços reais, textos reais de Cuidados/Dúvidas/Depoimentos, autorização de
uso das fotos/vídeos e das clientes, domínio e repositório remoto.

## Riscos
- Fotos macro de joia exigem boa resolução; as do Instagram são comprimidas.
- Sem preço/medida reais, a sacola mostra valores de exemplo.
- Prints de depoimentos têm dados de clientes: não usar.

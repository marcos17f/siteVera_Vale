# Site Vera Vale Semijoias Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site-vitrine da Vera Vale Semijoias (prata 925, moissanite, pedras naturais) com catálogo e sacola que finaliza no WhatsApp, a partir do site-base, com identidade, mídia e hero novos.

**Architecture:** Copiar o projeto-base (branch `main`) sem histórico, mídia nem docs. Os componentes dependem do contrato `data/catalog.ts` e de `useCart` (`count`, `add`, `addMany`, `open`); reescrevemos o catálogo e os textos, trocamos o hero e acrescentamos seções de conteúdo (Cuidados, Dúvidas, Depoimentos, Atendimento).

**Tech Stack:** Next.js 16 + TS + GSAP + Vitest (CSS próprio herdado dos sites-base, sem Tailwind).

**Spec:** `docs/superpowers/specs/2026-12-18-vera-vale-site-design.md`

## Global Constraints

- Pasta `C:\Users\okiss\Desktop\vera-vale-site`, repositório próprio (`main`). Dev na porta 3600.
- Paleta (substitui os tokens herdados em `app/globals.css`): `--cream/--paper` marfim `#f4efe8`/`#faf6f0`; `--green`→café-expresso `#2b211c`; `--green2` `#4a3a30`; `--sage`→conhaque `#9a6b45`; `--ink` `#1d1612`; `--mute` `#85776b`; greige `#b9aa9a` como `--stone`. Serifada Cormorant Garamond + Inter (herdado).
- Marca: "Vera Vale", wordmark em texto. Slogan: "Prata 925 · Moissanite · Pedras naturais". Instagram `https://www.instagram.com/veravalesemijoias/`, loja on-line `https://bit.ly/Veravalesemijoias`. WhatsApp **exemplo** `5589999999999` num único lugar (`WHATSAPP` em `data/catalog.ts`).
- Nada de nomes, locais, contatos nem textos dos sites-base em qualquer arquivo de código/dados/docs de uso; teste automatizado (`lib/marca.test.ts`).
- Textos em PT-BR. Conteúdo de Cuidados/Dúvidas/Depoimentos/Manifesto é provisório e genérico, marcado em comentário; não afirmar garantia, prazo ou política como fato.
- Depoimentos só em texto; nenhuma imagem de print de conversa em `public/`.
- `prefers-reduced-motion`: vídeos parados no poster (`Media`), sem pin/translação (arara vira faixa rolável), sem reveal por letra, cursor desligado, hero sem parallax.
- Mobile 390 px sem scroll horizontal; JS inicial ≤ ~250 kB gzip. `localStorage`/`sessionStorage` em try/catch; chave da sacola `vera:sacola`.
- Mídia só sem texto/preço/marca de terceiros/print de cliente; fotos ≤1200 px JPEG q80; vídeos 720p, `-an`, ≤12 s, com `.jpg` de poster no mesmo caminho.
- Sem menção a ferramentas de IA em commits ou arquivos versionados; pastas locais de ferramentas ficam em `.git/info/exclude`, não em `.gitignore`.

## Review Focus

- Vazamento de marca/contato da dos sites-base em qualquer arquivo versionado (Task 2 e 3).
- Peça sem variação (colar sem tamanho) entra direto; anel/pulseira com medida exige escolha e trava "Finalizar" (Task 3 e 6).
- `looks` com 2+ peças: `addMany` adiciona todas; peça de uma categoria sem variação não gera aviso (Task 6).
- Hero com vídeo que falha ou com `reduced-motion`: mostra o poster, sem área vazia e sem movimento (Task 4).
- FAQ acessível por teclado (`details/summary` nativo) e sem conteúdo que pareça fato de política (Task 7).
- Nenhuma imagem de print de conversa nem dado de cliente em `public/` (Task 2 e 7).
- Filtro de Peças altera a altura: `RefreshScroll` continua recalculando os ScrollTriggers (Task 6).

---

### Task 1: Base copiada da site-base e limpeza de marca

**Files:**
- Create/Copy: todo o projeto-base exceto `.git`, `node_modules`, `.next`, `.superpowers`, `docs`, `public/media`, `scripts/midia.json`, `README.md`, `AGENTS.md`
- Modify: `package.json` (`name`: `vera-vale-site`, `dev`: `next dev -p 3600`), `app/layout.tsx` (metadata), `components/Nav.tsx`, `components/Footer.tsx`, `components/WhatsAppChat.tsx`, `components/Cart.tsx`/`lib/storage.ts` (chave `vera:sacola`), `lib/marca.test.ts` (nova lista proibida)

**Interfaces:**
- Produces: projeto que roda `npm run dev` (3600), `npm test`, `npm run build`, com a UI do site-base ainda sem dados (a ser trocada nas próximas tasks).
- `lib/marca.test.ts`: `PROIBIDO` (nomes, locais e contatos dos sites-base, codificados no teste`, varrendo `app`, `components`, `data`, `lib`, `scripts` (exceto o próprio teste) e `README.md`.

- [ ] **Step 1:** Copiar com `robocopy` os arquivos acima para `vera-vale-site`; `git add` dos fontes; rodar `specify init --here --force --non-interactive --script ps` (fluxo padrão de projeto de código) e então adicionar as pastas geradas por ele ao `.git/info/exclude`.
- [ ] **Step 2:** Atualizar `package.json`; `npm install`; `npx vitest run` (os testes de `catalog`/`marca` podem falhar até as próximas tasks: aceitável só aqui, anotar no ledger).
- [ ] **Step 3: Teste que falha**: trocar a lista proibida em `lib/marca.test.ts` e rodar → FAIL listando os arquivos com "site-base".
- [ ] **Step 4:** Commit `chore: base copiada do site-base` (com os testes de marca ainda vermelhos, ledger registra a ordem).

### Task 2: Curadoria e processamento de mídia

**Files:**
- Create: `scripts/midia.py`, `scripts/midia.json`, `public/media/**`

**Interfaces:**
- Produces (`public/media`): `hero/h1.mp4` + `h1.jpg` (vídeo macro do hero, ≤12 s); `reels/r1..r3.mp4` + `.jpg` (vídeos de apoio); `pecas/<slug>-N.jpg` (fotos por peça); `posts/001..012.jpg` (galeria); `elas-usam/001..008.jpg` (clientes usando); `brand/` (sem logo de terceiros).

- [ ] **Step 1:** Gerar contact sheets numeradas das 96 fotos e do primeiro quadro dos 9 vídeos de `C:\Users\okiss\Downloads\veravalesemijoias` (Pillow + ffmpeg), ver todas e classificar: peças por categoria (colares, brincos, anéis, pulseiras, moissanite), fotos de clientes usando, vídeos para o hero. **Descartar** prints de conversas/depoimentos, fotos com preço/texto/outra marca e rostos de clientes sem relação com a peça.
- [ ] **Step 2:** Registrar a escolha em `scripts/midia.json` (índice → arquivo → destino) e implementar `scripts/midia.py` (fotos: thumbnail 1200, JPEG q80; vídeos: `ffmpeg -an -vf scale=720:-2 -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -t 12` mais um quadro `.jpg`); rodar.
- [ ] **Step 3:** Conferir `du -sh public/media` ≤ 30 MB e ver as miniaturas finais (hero e pôsteres).
- [ ] **Step 4:** Commit `chore: mídia otimizada da Vera Vale`.

### Task 3: Catálogo e conteúdo

**Files:**
- Modify: `data/catalog.ts`, `lib/catalog.test.ts`, `lib/sacola.ts` (se preciso), `lib/sacola.test.ts`
- Create: `data/conteudo.ts`

**Interfaces:**
- Produces (`data/catalog.ts`, mesmo contrato): `WHATSAPP`, `INSTAGRAM`, `LOJA_ONLINE`, `type CategoryId = "colares"|"brincos"|"aneis"|"pulseiras"|"moissanite"`, `categories`, `Product`, `allProducts` (peças reais das fotos, preços de EXEMPLO; anéis com `sizes` tipo `"Aro 14/Aro 16/Aro 18/Aro 20"`, pulseiras `"16 cm/18 cm"`; colares/brincos sem `sizes`), `sizeOptions`, `categoryLabel`, `byId`, `poster`, `cover`, `brl`, `waLink`, `looks` (conjuntos de 2+ peças), `campanha`, `elasUsam`, `heroVideo`, `heroReels`.
- Produces (`data/conteudo.ts`): `cuidados: {titulo: string; texto: string}[]`, `faq: {pergunta: string; resposta: string}[]`, `depoimentos: {texto: string; autora: string}[]` (autora só primeiro nome ou "Cliente"), `ATENDIMENTO: {texto: string}`; tudo genérico, com comentário `// provisório: a loja revisa`.

- [ ] **Step 1: Testes que falham** em `lib/catalog.test.ts`: ids únicos; toda mídia existe no disco (incl. `heroVideo`, pôsteres); todo `look.pieces` existe e tem ≥ 2 peças; `sizeOptions("Aro 14/Aro 16")`; `brl`/`waLink` (acentos e `&`); `conteudo`: cada item de `cuidados`/`faq`/`depoimentos` tem textos não vazios e `faq` não contém as palavras `garantia`, `prazo`, `dias úteis`, `reembolso` (evita política inventada).
- [ ] **Step 2:** `npx vitest run lib/catalog` → FAIL.
- [ ] **Step 3:** Escrever `data/catalog.ts` e `data/conteudo.ts` com as peças e a mídia da Task 2; `lib/sacola.test.ts` ajustado aos ids novos (linha com e sem tamanho, `faltaTamanho`, `catalogoParaReconciliar`).
- [ ] **Step 4:** `npx vitest run` verde (incluindo `marca.test` quando os componentes forem trocados nas tasks seguintes; se ainda falhar por componentes, anotar no ledger). Commit `feat: catálogo e conteúdo da Vera Vale`.

### Task 4: Identidade, hero novo, marquee, categorias e manifesto

**Files:**
- Modify: `app/globals.css` (tokens e regras do hero antigo), `app/layout.tsx`, `components/Nav.tsx`, `components/Footer.tsx`, `components/WhatsAppChat.tsx`, `components/Categorias.tsx`, `components/Manifesto.tsx`, `app/page.tsx`
- Create: `components/Hero.tsx` (substitui o mosaico), `components/HeroFita.tsx`

**Interfaces:**
- Consumes: `heroVideo`, `allProducts`, `categories`, `useCart().add`, `Media`.
- Produces: `<Hero />` (vídeo macro em tela cheia com overlay, título gigante centralizado "Prata 925", subtítulo "Moissanite · pedras naturais", CTA "Ver as peças" → `#pecas`, `<HeroFita />` embaixo); `<HeroFita />` (fileira de 5–6 peças em destaque que se desloca em `x` com o scroll via ScrollTrigger `scrub`; sob `reduced-motion` fica estática e rolável).

- [ ] **Step 1:** Trocar os tokens de cor e textos de marca (Nav: abas Categorias/Coleção/"A Vera Vale"; Footer; WhatsAppChat: mensagem "Vim pelo site da Vera Vale…"); wordmark "VERA VALE" no lugar do logo.
- [ ] **Step 2:** `Hero` com `Media video={heroVideo} poster={poster(heroVideo)} eager`; se o vídeo falhar ou `reduced-motion`, o pôster cobre (comportamento do `Media`); título em linhas por letra como no original, com `reduced-motion` sem animação.
- [ ] **Step 3:** `Categorias` (Colares/Brincos/Anéis/Pulseiras/Moissanite) com fotos laterais por categoria, `Manifesto` com a copy provisória da Vera Vale; frases do `Marquee`: "Prata 925", "Moissanite", "Pedras naturais", "Envio para todo o Brasil".
- [ ] **Step 4:** Verificar no navegador (1536 px e iframe 390 px): hero, fita deslizando, categorias, manifesto; `tsc`, `vitest`, `build` verdes. Commit `feat: identidade, hero e primeiras seções`.

### Task 5: Sacola e textos de compra

**Files:**
- Modify: `components/Cart.tsx`, `lib/whatsapp.ts` (cabeçalho da mensagem), `lib/storage.ts` (`CHAVE = "vera:sacola"`)

**Interfaces:**
- Produces: sacola com o rótulo certo para variações de joia ("Escolha o aro/medida"), mensagem "Olá! Gostaria de fazer este pedido:" mantida; `useCart` com a mesma API.

- [ ] **Step 1: Teste que falha** em `lib/storage.test.ts`: a chave usada é `vera:sacola` (stub de `localStorage.getItem` conferindo o argumento).
- [ ] **Step 2:** Implementar; ajustar rótulos em `Cart.tsx` ("Escolha o aro/medida de: …").
- [ ] **Step 3:** Verificar no navegador: adicionar colar (sem variação), anel (com aro), ver trava/aviso, link `wa.me` com `&` no nome. `tsc`/`vitest`/`build` verdes. Commit `feat: sacola da Vera Vale`.

### Task 6: Conjuntos, galeria, vitrine e peças

**Files:**
- Modify: `components/Looks.tsx` ("Monte seu conjunto"), `components/Campanha.tsx`, `components/Arara.tsx` ("Na vitrine"), `components/Pecas.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: `looks`, `campanha`, `allProducts`, `categories`, `useCart().add/addMany`.

- [ ] **Step 1:** Portar textos/títulos; `Looks` com 2+ peças (lista e total somam as peças); `Arara` com `PICKS` de ids reais; `Pecas` com filtro por categoria e o evento de categoria do site-base → `vera:cat` (evento compartilhado com `Categorias`).
- [ ] **Step 2:** Verificar `RefreshScroll` ainda no `page.tsx`; filtrar Peças e rolar: seções abaixo visíveis (não opacidade 0).
- [ ] **Step 3:** Verificar no navegador: conjunto de 2 peças vai à sacola com as duas linhas; vitrine fixa e libera; `reduced-motion` (CSS simulado) faz a vitrine rolável.
- [ ] **Step 4:** `tsc`/`vitest`/`build` verdes. Commit `feat: conjuntos, galeria, vitrine e peças`.

### Task 7: Elas usam, Depoimentos, Cuidados, Dúvidas e Atendimento

**Files:**
- Create: `components/Depoimentos.tsx`, `components/Cuidados.tsx`, `components/Duvidas.tsx`, `components/Atendimento.tsx`
- Modify: `components/ElasUsam.tsx`, `app/globals.css` (estilos das seções novas, no vocabulário existente), `app/page.tsx`
- Delete: `components/Provadores.tsx`, `VisiteALoja.tsx`, `Trocas.tsx`, `CartaoPresente.tsx` e o componente da seção "sobre a loja" do site-base (e CSS/dados correspondentes)

**Interfaces:**
- Consumes: `elasUsam`, `depoimentos`, `cuidados`, `faq`, `ATENDIMENTO`, `INSTAGRAM`, `LOJA_ONLINE`, `waLink`.

- [ ] **Step 1:** `Depoimentos` (cartões de texto, sem imagem de print), `Cuidados` (grade de dicas), `Duvidas` com `<details><summary>` nativo (teclado/leitor de tela de graça), `Atendimento` (WhatsApp, Instagram, link da loja on-line).
- [ ] **Step 2:** Ordem final em `app/page.tsx`: Hero → Marquee → Categorias → Manifesto → Looks → Campanha → Arara → Pecas → ElasUsam → Depoimentos → Cuidados → Duvidas → Atendimento → Footer.
- [ ] **Step 3:** Verificar no navegador: FAQ abre/fecha com teclado; todas as seções renderizam em 1536 px e 390 px sem overflow.
- [ ] **Step 4:** `tsc`/`vitest`/`build` verdes. Commit `feat: conteúdo, cuidados, dúvidas e atendimento`.

### Task 8: Limpeza e verificação final

**Files:**
- Modify: `README.md` (novo, PT-BR: rodar, onde trocar dados, mídia, pendências)

- [ ] **Step 1:** Remover órfãos (componentes, CSS, dados, `scripts` antigos) com `grep` de imports; `npx vitest run lib/marca` verde (nenhum rastro da sites-base, README incluso).
- [ ] **Step 2:** `tsc`, suíte completa e `npm run build` verdes; medir JS gzip dos chunks (≤ ~250 kB).
- [ ] **Step 3:** Percorrer a página inteira em 1536 px e iframe 390 px: sem scroll horizontal, 0 imagens quebradas, 0 vídeos com erro, sem erro de console (ignorar o aviso de hidratação de extensão `data-vb-original-volume`), conferir com `read_page`/JS que não há texto de marca antiga.
- [ ] **Step 4:** `README.md` com as pendências (WhatsApp, preços, textos, autorização, domínio/repositório). Commit `docs: README e limpeza`.

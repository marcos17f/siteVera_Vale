// Conteúdo institucional. Cuidados e Moissanite vêm dos posts da própria loja (carrosséis "Como cuidar das suas
// joias" e "O que é moissanite?"), resumidos. A loja confirma antes de publicar.

export const cuidados: { titulo: string; texto: string }[] = [
  { titulo: "Como limpar", texto: "Deixe a peça em um recipiente com água e detergente por 30 minutos. Esfregue com uma escova de dente por toda a extensão, enxágue em água corrente, seque o excesso com um pano macio e finalize com secador de cabelo no ar quente." },
  { titulo: "Perfume e creme", texto: "Passe creme e perfume antes de colocar as peças e aguarde secar bem." },
  { titulo: "Guarde separadas", texto: "O atrito com outras peças pode ocasionar riscos e desgaste do banho." },
  { titulo: "Mar e piscina", texto: "Sal e cloro são prejudiciais ao banho. Se esquecer, lave logo em seguida com água corrente e detergente." },
  { titulo: "Banho e esporte", texto: "Suor, atrito e resíduos de sabonete e shampoo comprometem o banho. Evite tomar banho ou praticar esportes com as peças." },
  { titulo: "Por que escurece", texto: "Produtos químicos, oxigênio, água salgada e o ácido úrico do suor podem escurecer ouro e prata. Manuseie com as mãos limpas e secas." },
]

export const moissanite: { titulo: string; intro: string; pontos: string[] } = {
  titulo: "O que é moissanite?",
  intro: "Segundo a loja: descoberta em 1893 por Henri Moissan em um meteorito, a moissanite usada em joalheria é criada em laboratório. É composta por carbeto de silício e tem o maior índice de refração entre as pedras usadas em joalheria.",
  pontos: [
    "Brilho intenso, com mais “fogo” (a dispersão de luz colorida).",
    "Dureza 9,25 na escala Mohs: resiste muito bem a riscos.",
    "Criada em laboratório, sem mineração destrutiva.",
    "Hipoalergênica, segura para peles sensíveis.",
    "Pode ser usada em anéis, colares e brincos.",
    "Visual muito próximo ao do diamante, por um valor mais acessível.",
  ],
}

// provisório: a loja revisa; sem garantia, prazo ou política inventados (frete e condições são combinados no atendimento)
export const faq: { pergunta: string; resposta: string }[] = [
  { pergunta: "Como descubro o tamanho do meu anel?", resposta: "Dê uma volta com um fio ou uma tira de papel no dedo que deseja medir e faça um nó ou dobra. O fio deve ficar justinho, sem apertar. Corte o pedaço que envolve a parte de trás do dedo, meça com uma régua e envie a medida pelo WhatsApp que ajudamos a escolher o aro." },
  { pergunta: "Como funciona a compra?", resposta: "Você monta a sacola e o pedido vai pronto para o WhatsApp da loja. Pagamento e frete são combinados na conversa." },
  { pergunta: "Vocês enviam para todo o Brasil?", resposta: "Sim, o envio é para todo o Brasil. O valor do frete é combinado pelo WhatsApp." },
  { pergunta: "Vendem no atacado?", resposta: "Não, a venda é somente no varejo." },
  { pergunta: "O que é moissanite?", resposta: "É uma gema criada em laboratório, de brilho intenso e muito resistente. Veja a seção sobre moissanite nesta página." },
  { pergunta: "Como cuido das minhas joias?", resposta: "Evite mar, piscina, banho e esportes, guarde as peças separadas e limpe com água, detergente e pano macio. Os cuidados completos estão na seção Cuidados." },
]

// Só texto real e autorizado entra aqui (nunca prints de conversas): a seção só aparece quando houver itens.
export const depoimentos: { texto: string; autora: string }[] = []

export const ATENDIMENTO = {
  texto: "Atendemos pelo WhatsApp e pelo Instagram. É só escolher as peças, montar a sacola e enviar o pedido.",
}

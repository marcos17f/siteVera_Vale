// Catálogo da Vera Vale no contrato que os componentes esperam.
// DADOS DE EXEMPLO: WHATSAPP e todos os preços são provisórios (ver README); nomes vêm das fotos.
export const WHATSAPP = "5589999999999"
export const INSTAGRAM = "https://www.instagram.com/veravalesemijoias/"
export const LOJA_ONLINE = "https://bit.ly/Veravalesemijoias"

export type CategoryId = "colares" | "brincos" | "aneis" | "pulseiras" | "moissanite"

export const categories: { id: CategoryId; label: string }[] = [
  { id: "colares", label: "Colares" },
  { id: "brincos", label: "Brincos" },
  { id: "aneis", label: "Anéis" },
  { id: "pulseiras", label: "Pulseiras" },
  { id: "moissanite", label: "Moissanite" },
]

export type Product = {
  id: string
  name: string
  cat: CategoryId
  price?: number
  sizes?: string
  imgs: string[]
  video?: string
  soon?: boolean
}

const ARO = "Aro 14/Aro 16/Aro 18/Aro 20"
const CM = "16 cm/18 cm/20 cm"
const p = (id: string, name: string, cat: CategoryId, price: number, sizes?: string): Product => ({
  id, name, cat, price, sizes, imgs: [`/media/pecas/${id}.jpg`],
})

export const allProducts: Product[] = [
  p("colar-riviere", "Colar Rivière de Cristais", "colares", 229.9),
  p("colar-coracao-zirconias", "Colar Coração de Zircônias", "colares", 189.9),
  p("colar-ponto-de-luz", "Colar Ponto de Luz Degradê", "colares", 169.9),
  p("colar-medalhas", "Colar Medalha Nossa Senhora", "colares", 179.9),
  p("colar-perolas-flor", "Colar Pérolas e Flor", "colares", 169.9),
  p("colar-pontos-chuva", "Colar Chuva de Pontos de Luz", "colares", 159.9),
  p("colar-flores-coloridas", "Colares Flor Rubi e Esmeralda", "colares", 149.9),
  p("brinco-trevo-esmeralda", "Brinco Trevo Esmeralda", "brincos", 119.9),
  p("brinco-flor-safira", "Brinco Flor Safira", "brincos", 129.9),
  p("brinco-ponto-citrino", "Brincos Pontos de Luz Citrino", "brincos", 99.9),
  p("brinco-turmalina", "Brinco Turmalina Paraíba", "brincos", 139.9),
  p("argolas-chuva-cristais", "Argolas Chuva de Cristais", "brincos", 159.9),
  p("anel-peridoto", "Anel Peridoto", "aneis", 119.9, ARO),
  p("anel-citrino", "Anel Citrino", "aneis", 139.9, ARO),
  p("anel-alianca-brilhantes", "Aliança de Brilhantes", "aneis", 169.9, ARO),
  p("pulseira-tennis", "Pulseira Tennis de Cristais", "pulseiras", 249.9, CM),
  p("pulseiras-riviere", "Pulseiras Rivière Preta e Dourada", "pulseiras", 199.9, CM),
  p("pulseiras-perolas-cristais", "Pulseiras de Pérolas e Cristais", "pulseiras", 139.9, CM),
  p("pulseiras-perolas-coloridas", "Pulseiras de Pérolas com Pedras Coloridas", "pulseiras", 149.9, CM),
  p("pulseiras-douradas", "Pulseiras Douradas Finas", "pulseiras", 129.9, CM),
  p("anel-solitario", "Solitário Moissanite", "moissanite", 299.9, ARO),
  p("solitarios-moissanite", "Brincos Solitários Moissanite", "moissanite", 249.9),
  p("pingentes-moissanite", "Pingentes Moissanite", "moissanite", 199.9),
  p("colares-solitario-bandeja", "Colares Solitário Moissanite", "moissanite", 279.9),
]

// "Aro 14/Aro 16" -> ["Aro 14","Aro 16"]; "16 cm/18 cm" -> ["16 cm","18 cm"]; "Tamanho único" -> ["Único"]; sem medida -> [].
export const sizeOptions = (p: Product): string[] => {
  if (!p.sizes) return []
  if (/único/i.test(p.sizes)) return ["Único"]
  return p.sizes.split(/\s*\/\s*/).filter(Boolean)
}

export const categoryLabel = (c: CategoryId) => categories.find((x) => x.id === c)?.label ?? c

export const byId = (id: string): Product => {
  const found = allProducts.find((x) => x.id === id)
  if (!found) throw new Error(`Produto inexistente: ${id}`)
  return found
}

export const poster = (src: string) => src.replace(/\.mp4$/, ".jpg")
export const cover = (p: Product) => p.imgs[0] ?? (p.video ? poster(p.video) : undefined)
export const brl = (n?: number) =>
  n == null ? "Consulte" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const nn = (n: number) => String(n).padStart(3, "0")

// "Monte seu conjunto": combinações de 2 peças (a capa é uma foto no corpo).
export const looks: { id: string; title: string; cover: string; pieces: string[] }[] = [
  { id: "camadas", title: "Pulseiras em camadas", cover: "/media/looks/01.jpg", pieces: ["pulseiras-perolas-cristais", "pulseira-tennis"] },
  { id: "flores", title: "Flores de cristal", cover: "/media/looks/02.jpg", pieces: ["colar-flores-coloridas", "brinco-flor-safira"] },
  { id: "dourado", title: "Brilho dourado", cover: "/media/looks/03.jpg", pieces: ["colar-pontos-chuva", "pulseiras-douradas"] },
  { id: "ear-party", title: "Ear party", cover: "/media/looks/04.jpg", pieces: ["brinco-ponto-citrino", "argolas-chuva-cristais"] },
  { id: "fe-e-brilho", title: "Fé e brilho", cover: "/media/looks/05.jpg", pieces: ["colar-medalhas", "pulseiras-perolas-coloridas"] },
  { id: "riviere", title: "Rivière", cover: "/media/looks/06.jpg", pieces: ["colar-riviere", "colar-ponto-de-luz"] },
]

export const campanha = range(1, 12).map((n) => `/media/posts/${nn(n)}.jpg`)
export const elasUsam = range(1, 8).map((n) => `/media/elas-usam/${nn(n)}.jpg`)
export const heroVideo = "/media/hero/h1.mp4"

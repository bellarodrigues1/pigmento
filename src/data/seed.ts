import type { Order, Product } from "@/types"

// Catálogo inicial. Em um projeto real, isso viria de uma API/banco de dados.
export const SEED_PRODUCTS: Product[] = [
  { id: "aq-ultramar", name: "Azul Ultramar", category: "tintas", price: 4290, stock: 24, color: "#2B3BE0", code: "PB29", detail: "Aquarela, tubo 15 ml", description: "Azul profundo e levemente granulado, clássico para céus e sombras. Alta transparência e ótima mistura com terras." },
  { id: "aq-cadmio", name: "Amarelo Cádmio", category: "tintas", price: 5850, stock: 3, color: "#FFC21A", code: "PY35", detail: "Aquarela, tubo 15 ml", description: "Amarelo quente e opaco, com cobertura excelente. Ideal para luzes fortes e verdes vibrantes em mistura." },
  { id: "aq-quina", name: "Magenta Quinacridona", category: "tintas", price: 4990, stock: 18, color: "#C8235A", code: "PV19", detail: "Aquarela, tubo 15 ml", description: "Rosa-magenta transparente e muito resistente à luz. Faz violetas limpos com azul ultramar." },
  { id: "aq-siena", name: "Siena Queimada", category: "tintas", price: 3690, stock: 30, color: "#8A3B1E", code: "PBr7", detail: "Aquarela, tubo 15 ml", description: "Terra avermelhada e quente, indispensável para peles, madeira e para quebrar azuis." },
  { id: "ac-ftalo", name: "Verde Ftalo", category: "tintas", price: 3490, stock: 12, color: "#0B7A5C", code: "PG7", detail: "Acrílica, pote 120 ml", description: "Verde frio de alto poder tintorial. Pouca quantidade já tinge bastante; seca em cerca de 20 minutos." },
  { id: "ac-titanio", name: "Branco Titânio", category: "tintas", price: 3990, stock: 40, color: "#F4F4F0", code: "PW6", detail: "Acrílica, pote 250 ml", description: "Branco opaco de cobertura total, para clarear misturas e fazer realces." },
  { id: "gu-marfim", name: "Preto Marfim", category: "tintas", price: 1890, stock: 0, color: "#1E1C1A", code: "PBk9", detail: "Guache, tubo 20 ml", description: "Preto suave e levemente quente, com acabamento fosco aveludado." },
  { id: "ol-pirrol", name: "Laranja Pirrol", category: "tintas", price: 6400, stock: 9, color: "#F2611D", code: "PO73", detail: "Óleo, tubo 37 ml", description: "Laranja intenso e luminoso, semiopaco. Secagem lenta, ótima para trabalhar em camadas." },
  { id: "pa-aquarela", name: "Bloco Aquarela 300 g", category: "papeis", price: 8990, stock: 15, color: "#EFEBE1", detail: "Algodão 100%, A4, 12 folhas", description: "Papel de algodão com textura grão fino, colado nos quatro lados para não ondular com água." },
  { id: "pa-preto", name: "Papel Preto 160 g", category: "papeis", price: 3200, stock: 22, color: "#24232B", detail: "A3, pacote com 10", description: "Papel tingido na massa, ótimo para lápis branco, pastel seco e guache claro." },
  { id: "pi-redondo", name: "Pincel Redondo nº 8", category: "pinceis", price: 2750, stock: 35, color: "#C8235A", detail: "Sintético, cabo curto", description: "Ponta fina que volta ao formato, segura bastante água. O pincel coringa da aquarela." },
  { id: "pi-chato", name: "Pincel Chato nº 12", category: "pinceis", price: 2290, stock: 20, color: "#0B7A5C", detail: "Cerda natural, cabo longo", description: "Cerdas firmes para acrílica e óleo. Bom para áreas grandes e bordas retas." },
  { id: "pi-trincha", name: "Trincha 1 polegada", category: "pinceis", price: 3190, stock: 4, color: "#FFC21A", detail: "Mista, cabo de madeira", description: "Para fundos, aguadas largas e para molhar o papel antes de pintar." },
  { id: "ca-esboco", name: "Caderno de Esboço A5", category: "cadernos", price: 5490, stock: 28, color: "#15172B", detail: "Capa dura, 140 g, 96 folhas", description: "Papel encorpado que aceita grafite, nanquim e aguadas leves. Costura que abre 180°." },
  { id: "ca-sanfona", name: "Caderno Sanfona", category: "cadernos", price: 6990, stock: 7, color: "#2B3BE0", detail: "Aquarela 300 g, 14 × 14 cm", description: "Folhas em sanfona que abrem numa faixa contínua de quase 2 metros. Perfeito para diários de viagem." },
]

// Alguns pedidos de exemplo para o painel não começar vazio.
const daysAgo = (d: number) => new Date(Date.now() - d * 86400000).toISOString()

export const SEED_ORDERS: Order[] = [
  {
    id: "P1042", createdAt: daysAgo(0.2), status: "novo", sample: true,
    customer: { name: "Marina Lopes", email: "marina@exemplo.com", city: "Recife, PE", address: "Rua da Aurora, 120" },
    items: [
      { productId: "aq-ultramar", name: "Azul Ultramar", price: 4290, qty: 2, category: "tintas" },
      { productId: "pa-aquarela", name: "Bloco Aquarela 300 g", price: 8990, qty: 1, category: "papeis" },
    ],
    subtotal: 17570, discount: 0, shipping: 1990, total: 19560,
  },
  {
    id: "P1041", createdAt: daysAgo(1.5), status: "enviado", sample: true,
    customer: { name: "Caio Ferreira", email: "caio@exemplo.com", city: "Curitiba, PR", address: "Av. Sete de Setembro, 900" },
    items: [
      { productId: "ol-pirrol", name: "Laranja Pirrol", price: 6400, qty: 2, category: "tintas" },
      { productId: "pi-chato", name: "Pincel Chato nº 12", price: 2290, qty: 3, category: "pinceis" },
      { productId: "ca-esboco", name: "Caderno de Esboço A5", price: 5490, qty: 1, category: "cadernos" },
    ],
    subtotal: 25160, discount: 2516, shipping: 0, total: 22644,
  },
  {
    id: "P1040", createdAt: daysAgo(3), status: "entregue", sample: true,
    customer: { name: "Bianca Rocha", email: "bianca@exemplo.com", city: "Belo Horizonte, MG", address: "Rua Pernambuco, 45" },
    items: [
      { productId: "ca-sanfona", name: "Caderno Sanfona", price: 6990, qty: 1, category: "cadernos" },
      { productId: "pi-redondo", name: "Pincel Redondo nº 8", price: 2750, qty: 2, category: "pinceis" },
    ],
    subtotal: 12490, discount: 0, shipping: 1990, total: 14480,
  },
]

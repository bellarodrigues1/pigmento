// Tipos centrais da aplicação. Definir isso primeiro ajuda o TypeScript
// a avisar quando você usa um campo que não existe.

export type Category = "tintas" | "papeis" | "pinceis" | "cadernos"

export const CATEGORY_LABEL: Record<Category, string> = {
  tintas: "Tintas",
  papeis: "Papéis",
  pinceis: "Pincéis",
  cadernos: "Cadernos",
}

export type Product = {
  id: string
  name: string
  category: Category
  /** Preço em CENTAVOS (4290 = R$ 42,90). Inteiros evitam erros de arredondamento. */
  price: number
  stock: number
  /** Cor usada no desenho do produto */
  color: string
  /** Código internacional do pigmento, ex.: PB29 (só para tintas) */
  code?: string
  /** Linha curta: "Aquarela, tubo 15 ml" */
  detail: string
  description: string
}

export type CartItem = { productId: string; qty: number }

export type OrderStatus = "novo" | "enviado" | "entregue" | "cancelado"

export const STATUS_LABEL: Record<OrderStatus, string> = {
  novo: "Novo",
  enviado: "Enviado",
  entregue: "Entregue",
  cancelado: "Cancelado",
}

export type OrderLine = { productId: string; name: string; price: number; qty: number; category: Category }

export type Order = {
  id: string
  createdAt: string // data em ISO
  customer: { name: string; email: string; city: string; address: string }
  items: OrderLine[]
  subtotal: number
  discount: number
  shipping: number
  total: number
  status: OrderStatus
  /** Pedidos de exemplo que já vêm com a demonstração */
  sample?: boolean
}

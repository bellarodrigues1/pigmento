import type { CartItem, Product } from "@/types"

// Regras de negócio ficam em funções puras (sem React): fáceis de testar e reutilizar.
export const FREE_SHIPPING_FROM = 19900 // R$ 199,00
export const SHIPPING_FEE = 1990 // R$ 19,90
export const COUPONS: Record<string, number> = { ATELIE10: 0.1 } // cupom -> % de desconto

export type CartLine = { product: Product; qty: number; lineTotal: number }

export function cartLines(cart: CartItem[], products: Product[]): CartLine[] {
  return cart.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId)
    // Se o produto foi excluído no painel, ele some do carrinho
    return product ? [{ product, qty: item.qty, lineTotal: product.price * item.qty }] : []
  })
}

export function cartTotals(lines: CartLine[], coupon: string | null) {
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)
  const rate = coupon ? COUPONS[coupon] ?? 0 : 0
  const discount = Math.round(subtotal * rate)
  const afterDiscount = subtotal - discount
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  const count = lines.reduce((n, l) => n + l.qty, 0)
  return { subtotal, discount, shipping, total: afterDiscount + shipping, count, missingForFree: Math.max(0, FREE_SHIPPING_FROM - afterDiscount) }
}

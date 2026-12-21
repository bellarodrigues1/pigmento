import test from "node:test"
import assert from "node:assert/strict"
import { cartLines, cartTotals } from "./src/store/pricing.ts"

const item = { id: "azul", price: 4290 }
const lines = (price, qty = 1) => cartLines([{ productId: item.id, qty }], [{ ...item, price }])

test("carrinho vazio não cobra frete", () => {
  assert.equal(cartTotals([], null).total, 0)
})
test("multiplica preço em centavos pela quantidade", () => {
  assert.equal(cartTotals(lines(4290, 2), null).subtotal, 8580)
})
test("frete grátis a partir de R$ 199", () => {
  assert.equal(cartTotals(lines(19899), null).shipping, 1990)
  assert.equal(cartTotals(lines(19900), null).shipping, 0)
})
test("aplica o cupom antes de calcular o frete", () => {
  const order = cartTotals(lines(20000), "ATELIE10")
  assert.equal(order.discount, 2000)
  assert.equal(order.shipping, 1990)
  assert.equal(order.total, 19990)
})
test("ignora produtos que saíram do catálogo", () => {
  assert.deepEqual(cartLines([{ productId: "removido", qty: 1 }], [item]), [])
})

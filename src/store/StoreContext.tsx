import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react"
import type { CartItem, Order, OrderStatus, Product } from "@/types"
import { SEED_ORDERS, SEED_PRODUCTS } from "@/data/seed"
import { cartLines, cartTotals } from "./pricing"

/*
  ESTADO GLOBAL COM useReducer + Context
  ---------------------------------------
  - `State` é tudo o que a loja sabe: produtos, carrinho, pedidos e cupom.
  - Componentes NÃO mudam o estado direto: eles "despacham" uma ação
    (ex.: { type: "cart/add", productId }). O reducer decide o novo estado.
  - Vantagem: toda regra de mudança fica num só lugar, previsível e testável.
  É o mesmo padrão do Redux, mas sem biblioteca extra.
*/

type State = { products: Product[]; cart: CartItem[]; orders: Order[]; coupon: string | null }

type Action =
  | { type: "cart/add"; productId: string; qty?: number }
  | { type: "cart/setQty"; productId: string; qty: number }
  | { type: "cart/remove"; productId: string }
  | { type: "cart/coupon"; code: string | null }
  | { type: "order/place"; order: Order }
  | { type: "order/status"; id: string; status: OrderStatus }
  | { type: "product/save"; product: Product }
  | { type: "product/delete"; id: string }
  | { type: "demo/reset" }

const initialState: State = { products: SEED_PRODUCTS, cart: [], orders: SEED_ORDERS, coupon: null }

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "cart/add": {
      const product = state.products.find((p) => p.id === action.productId)
      if (!product) return state
      const current = state.cart.find((i) => i.productId === action.productId)?.qty ?? 0
      const qty = clamp(current + (action.qty ?? 1), 0, product.stock) // nunca passa do estoque
      if (qty === current) return state
      const others = state.cart.filter((i) => i.productId !== action.productId)
      return { ...state, cart: [...others, { productId: action.productId, qty }] }
    }
    case "cart/setQty": {
      const product = state.products.find((p) => p.id === action.productId)
      const qty = clamp(action.qty, 0, product?.stock ?? 0)
      return {
        ...state,
        cart: qty === 0
          ? state.cart.filter((i) => i.productId !== action.productId)
          : state.cart.map((i) => (i.productId === action.productId ? { ...i, qty } : i)),
      }
    }
    case "cart/remove":
      return { ...state, cart: state.cart.filter((i) => i.productId !== action.productId) }
    case "cart/coupon":
      return { ...state, coupon: action.code }
    case "order/place": {
      // Ao confirmar o pedido: baixa o estoque, salva o pedido e esvazia o carrinho
      const products = state.products.map((p) => {
        const line = action.order.items.find((l) => l.productId === p.id)
        return line ? { ...p, stock: p.stock - line.qty } : p
      })
      return { ...state, products, orders: [action.order, ...state.orders], cart: [], coupon: null }
    }
    case "order/status":
      return { ...state, orders: state.orders.map((o) => (o.id === action.id ? { ...o, status: action.status } : o)) }
    case "product/save": {
      const exists = state.products.some((p) => p.id === action.product.id)
      const products = exists
        ? state.products.map((p) => (p.id === action.product.id ? action.product : p))
        : [action.product, ...state.products]
      // Se o estoque diminuiu, ajusta o carrinho
      const cart = state.cart
        .map((i) => (i.productId === action.product.id ? { ...i, qty: Math.min(i.qty, action.product.stock) } : i))
        .filter((i) => i.qty > 0)
      return { ...state, products, cart }
    }
    case "product/delete":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.id),
        cart: state.cart.filter((i) => i.productId !== action.id),
      }
    case "demo/reset":
      return initialState
  }
}

/*
  PERSISTÊNCIA
  localStorage guarda os dados no navegador de quem está usando, então
  carrinho, produtos e pedidos sobrevivem a um recarregamento.
  Sempre com try/catch: o navegador pode bloquear o acesso.
  (Num e-commerce real isso seria um backend + banco de dados.)
*/
const STORAGE_KEY = "pigmento:v1"

function loadState(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...initialState, ...JSON.parse(raw) }
  } catch { /* sem acesso ou JSON inválido: usa os dados iniciais */ }
  return initialState
}

type Store = ReturnType<typeof useStoreValue>
const StoreContext = createContext<Store | null>(null)

function useStoreValue() {
  // O terceiro argumento faz o carregamento só uma vez, na montagem
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { /* ignora */ }
  }, [state])

  // useMemo: só recalcula o carrinho quando produtos/carrinho/cupom mudam
  const lines = useMemo(() => cartLines(state.cart, state.products), [state.cart, state.products])
  const totals = useMemo(() => cartTotals(lines, state.coupon), [lines, state.coupon])

  // "Ações" com nomes legíveis, para os componentes não montarem objetos de ação
  const actions = useMemo(() => ({
    addToCart: (productId: string, qty = 1) => dispatch({ type: "cart/add", productId, qty }),
    setQty: (productId: string, qty: number) => dispatch({ type: "cart/setQty", productId, qty }),
    removeFromCart: (productId: string) => dispatch({ type: "cart/remove", productId }),
    applyCoupon: (code: string | null) => dispatch({ type: "cart/coupon", code }),
    setOrderStatus: (id: string, status: OrderStatus) => dispatch({ type: "order/status", id, status }),
    saveProduct: (product: Product) => dispatch({ type: "product/save", product }),
    deleteProduct: (id: string) => dispatch({ type: "product/delete", id }),
    resetDemo: () => dispatch({ type: "demo/reset" }),
  }), [])

  const placeOrder = (customer: Order["customer"]): Order => {
    const order: Order = {
      // número sequencial: maior número existente + 1 (P1042 -> P1043)
      id: "P" + (Math.max(1000, ...state.orders.map((o) => Number(o.id.slice(1)) || 0)) + 1),
      createdAt: new Date().toISOString(),
      customer,
      items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, qty: l.qty, category: l.product.category })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      status: "novo",
    }
    dispatch({ type: "order/place", order })
    return order
  }

  return { ...state, lines, totals, ...actions, placeOrder }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const value = useStoreValue()
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

/** Hook para qualquer componente acessar a loja: const { cart, addToCart } = useStore() */
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore precisa estar dentro de <StoreProvider>")
  return ctx
}

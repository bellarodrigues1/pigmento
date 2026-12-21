import { Plus } from "lucide-react"
import type { Product } from "@/types"
import { useStore } from "@/store/StoreContext"
import { money } from "@/lib/format"
import { Swatch } from "./Swatch"
import { toast } from "sonner"

type Props = { product: Product; onOpen: () => void }

export function ProductCard({ product, onOpen }: Props) {
  const { cart, addToCart } = useStore()
  const inCart = cart.find((i) => i.productId === product.id)?.qty ?? 0
  const soldOut = product.stock === 0
  const maxed = inCart >= product.stock

  const add = () => {
    addToCart(product.id)
    toast.success(`${product.name} adicionado ao carrinho`)
  }

  return (
    <article className="group flex flex-col">
      {/* Área clicável que abre o detalhe. Usamos <button> para funcionar no teclado. */}
      <button
        onClick={onOpen}
        className="relative rounded-md bg-muted p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <Swatch category={product.category} color={product.color} className={soldOut ? "opacity-40 grayscale" : ""} />
        {product.code && <span className="absolute left-3 top-3 text-xs font-semibold text-muted-foreground">{product.code}</span>}
        {soldOut && <span className="absolute right-3 top-3 rounded-full bg-foreground px-2 py-0.5 text-xs font-semibold text-background">Esgotado</span>}
        {!soldOut && product.stock <= 5 && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
            {product.stock === 1 ? "Última unidade" : `Últimas ${product.stock}`}
          </span>
        )}
      </button>

      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="font-semibold leading-snug">{product.name}</h3>
        <p className="text-sm text-muted-foreground">{product.detail}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="text-lg font-bold tabular-nums">{money(product.price)}</span>
          <button
            onClick={add}
            disabled={soldOut || maxed}
            className="inline-flex h-10 items-center justify-center gap-1 rounded-full max-sm:w-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <Plus className="size-4" aria-hidden />
            {inCart > 0 ? `${inCart} no carrinho` : "Adicionar"}
          </button>
        </div>
      </div>
    </article>
  )
}

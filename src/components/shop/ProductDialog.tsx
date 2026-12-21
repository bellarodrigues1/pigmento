import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useStore } from "@/store/StoreContext"
import { CATEGORY_LABEL } from "@/types"
import { money } from "@/lib/format"
import { Swatch } from "./Swatch"
import { QtyStepper } from "./QtyStepper"
import { toast } from "sonner"

/* Janela de detalhe do produto. Recebe só o id: os dados vêm da loja,
   então qualquer edição no painel aparece aqui na hora. */
type Props = { productId: string | null; onClose: () => void }

export function ProductDialog({ productId, onClose }: Props) {
  const { products, cart, addToCart } = useStore()
  const product = products.find((p) => p.id === productId)
  const inCart = cart.find((i) => i.productId === productId)?.qty ?? 0
  const available = product ? product.stock - inCart : 0
  const [qty, setQty] = useState(1)

  useEffect(() => setQty(1), [productId]) // volta para 1 ao trocar de produto

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0 sm:rounded-lg">
        {product && (
          <div className="grid md:grid-cols-2">
            <div className="grid place-items-center bg-muted p-8">
              <Swatch category={product.category} color={product.color} title={product.name} className="max-w-xs" />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-sm text-muted-foreground">
                {CATEGORY_LABEL[product.category]}{product.code ? `, pigmento ${product.code}` : ""}
              </p>
              <DialogTitle className="font-wide mt-1 text-3xl font-extrabold leading-tight">{product.name}</DialogTitle>
              <p className="mt-1 text-muted-foreground">{product.detail}</p>
              <DialogDescription className="mt-4 text-base leading-relaxed text-foreground">{product.description}</DialogDescription>
              <p className="mt-6 text-2xl font-bold tabular-nums">{money(product.price)}</p>
              <p className="text-sm text-muted-foreground">
                {product.stock === 0 ? "Esgotado no momento" : `${product.stock} em estoque${inCart ? `, ${inCart} no seu carrinho` : ""}`}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <QtyStepper value={qty} min={1} max={Math.max(1, available)} onChange={setQty} label="Quantidade" />
                <button
                  disabled={available <= 0}
                  onClick={() => { addToCart(product.id, qty); toast.success(`${qty} × ${product.name} no carrinho`); onClose() }}
                  className="h-11 flex-1 rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {available <= 0 ? (product.stock === 0 ? "Esgotado" : "Limite do estoque no carrinho") : "Adicionar ao carrinho"}
                </button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

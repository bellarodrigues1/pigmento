import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { useStore } from "@/store/StoreContext"
import { COUPONS, FREE_SHIPPING_FROM } from "@/store/pricing"
import { money } from "@/lib/format"
import { Swatch } from "./Swatch"
import { QtyStepper } from "./QtyStepper"

type Props = { open: boolean; onOpenChange: (o: boolean) => void; onCheckout: () => void; onBrowse: () => void }

export function CartSheet({ open, onOpenChange, onCheckout, onBrowse }: Props) {
  const { lines, totals, coupon, setQty, removeFromCart, applyCoupon } = useStore()
  const [code, setCode] = useState("")
  const [couponError, setCouponError] = useState("")

  const submitCoupon = (e: React.FormEvent) => {
    e.preventDefault() // impede o formulário de recarregar a página
    const normalized = code.trim().toUpperCase()
    if (COUPONS[normalized]) { applyCoupon(normalized); setCouponError(""); setCode("") }
    else setCouponError(`O cupom “${code}” não existe. Tente ATELIE10.`)
  }

  // Barra de progresso até o frete grátis
  const progress = Math.min(100, ((FREE_SHIPPING_FROM - totals.missingForFree) / FREE_SHIPPING_FROM) * 100)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b p-5 text-left">
          <SheetTitle className="font-wide text-2xl font-extrabold">Carrinho</SheetTitle>
          <SheetDescription>{totals.count === 0 ? "Nenhum item ainda" : `${totals.count} ${totals.count === 1 ? "item" : "itens"}`}</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="grid flex-1 place-content-center gap-4 p-8 text-center">
            <Swatch category="tintas" color="#2B3BE0" className="mx-auto w-40 opacity-30" />
            <p className="text-muted-foreground">Seu carrinho está vazio. Que tal começar pela cartela de aquarelas?</p>
            <button onClick={() => { onOpenChange(false); onBrowse() }} className="mx-auto h-11 rounded-full bg-primary px-6 font-semibold text-primary-foreground">
              Ver catálogo
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-5">
              {lines.map(({ product, qty, lineTotal }) => (
                <li key={product.id} className="flex gap-3 py-4">
                  <div className="w-20 shrink-0 rounded bg-muted p-1.5">
                    <Swatch category={product.category} color={product.color} />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="font-semibold leading-tight">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{money(product.price)} cada</p>
                      </div>
                      <p className="font-semibold tabular-nums">{money(lineTotal)}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper value={qty} max={product.stock} onChange={(n) => setQty(product.id, n)} label={`Quantidade de ${product.name}`} />
                      <button onClick={() => removeFromCart(product.id)} className="grid size-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive" aria-label={`Remover ${product.name}`}>
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t bg-muted/40 p-5">
              <div>
                <p className="text-sm">
                  {totals.missingForFree > 0 ? <>Faltam <strong>{money(totals.missingForFree)}</strong> para o frete grátis</> : <strong>Frete grátis garantido</strong>}
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-border" aria-hidden>
                  <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {coupon ? (
                <p className="flex items-center justify-between text-sm">
                  <span>Cupom <strong>{coupon}</strong> aplicado</span>
                  <button onClick={() => applyCoupon(null)} className="text-muted-foreground underline underline-offset-4">Remover</button>
                </p>
              ) : (
                <form onSubmit={submitCoupon} className="space-y-1">
                  <div className="flex gap-2">
                    <Input id="cupom" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Cupom de desconto" aria-label="Cupom de desconto" className="h-10" />
                    <button className="h-10 rounded-md border bg-background px-4 text-sm font-semibold hover:bg-muted">Aplicar</button>
                  </div>
                  {couponError && <p className="text-sm text-destructive" role="alert">{couponError}</p>}
                </form>
              )}

              <dl className="space-y-1 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{money(totals.subtotal)}</dd></div>
                {totals.discount > 0 && <div className="flex justify-between text-primary"><dt>Desconto</dt><dd className="tabular-nums">− {money(totals.discount)}</dd></div>}
                <div className="flex justify-between"><dt>Frete</dt><dd className="tabular-nums">{totals.shipping ? money(totals.shipping) : "Grátis"}</dd></div>
                <div className="flex justify-between border-t pt-2 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{money(totals.total)}</dd></div>
              </dl>
              <button onClick={onCheckout} className="h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Finalizar pedido
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

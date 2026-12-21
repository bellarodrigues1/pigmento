import { useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useStore } from "@/store/StoreContext"
import { money } from "@/lib/format"
import type { Order } from "@/types"

type Props = { open: boolean; onOpenChange: (o: boolean) => void }
type Form = Order["customer"]
const empty: Form = { name: "", email: "", city: "", address: "" }

/* Validação simples feita à mão. Retorna um objeto { campo: "mensagem" }.
   Em projetos maiores, bibliotecas como react-hook-form + zod ajudam. */
function validate(f: Form) {
  const errors: Partial<Record<keyof Form, string>> = {}
  if (f.name.trim().length < 3) errors.name = "Digite seu nome completo."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.email = "Digite um e-mail válido, como nome@email.com."
  if (!f.address.trim()) errors.address = "Informe rua e número para a entrega."
  if (!f.city.trim()) errors.city = "Informe a cidade e o estado."
  return errors
}

export function CheckoutDialog({ open, onOpenChange }: Props) {
  const { totals, lines, placeOrder } = useStore()
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [placed, setPlaced] = useState<Order | null>(null)

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    setPlaced(placeOrder(form))
    setForm(empty)
  }

  const close = (o: boolean) => { onOpenChange(o); if (!o) { setPlaced(null); setErrors({}) } }

  const field = (key: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={`co-${key}`}>{label}</Label>
      <Input id={`co-${key}`} value={form[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `co-${key}-err` : undefined} className="h-11" {...props} />
      {errors[key] && <p id={`co-${key}-err`} className="text-sm text-destructive">{errors[key]}</p>}
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        {placed ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto size-14 text-primary" />
            <DialogTitle className="font-wide mt-4 text-2xl font-extrabold">Pedido {placed.id} confirmado</DialogTitle>
            <DialogDescription className="mt-2 text-base">
              Total de {money(placed.total)}. O pedido já aparece no painel da loja, com status “Novo”.
            </DialogDescription>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={() => close(false)} className="h-11 rounded-full border px-5 font-semibold hover:bg-muted">Continuar comprando</button>
              <a href="#painel" onClick={() => close(false)} className="inline-flex h-11 items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground">Ver no painel</a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <div>
              <DialogTitle className="font-wide text-2xl font-extrabold">Finalizar pedido</DialogTitle>
              <DialogDescription>Loja de demonstração: nenhum pagamento é cobrado.</DialogDescription>
            </div>
            {field("name", "Nome completo", { autoComplete: "name" })}
            {field("email", "E-mail", { type: "email", autoComplete: "email" })}
            {field("address", "Endereço", { autoComplete: "street-address", placeholder: "Rua e número" })}
            {field("city", "Cidade e estado", { placeholder: "São Paulo, SP" })}

            <div className="rounded-md bg-muted p-4 text-sm">
              {lines.map((l) => (
                <p key={l.product.id} className="flex justify-between gap-2"><span>{l.qty} × {l.product.name}</span><span className="tabular-nums">{money(l.lineTotal)}</span></p>
              ))}
              <p className="mt-2 flex justify-between border-t pt-2 font-bold"><span>Total</span><span className="tabular-nums">{money(totals.total)}</span></p>
            </div>
            <button disabled={!lines.length} className="h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
              Confirmar pedido de {money(totals.total)}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

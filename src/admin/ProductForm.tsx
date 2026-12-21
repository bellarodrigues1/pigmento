import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CATEGORY_LABEL, type Category, type Product } from "@/types"
import { parseMoney } from "@/lib/format"
import { Swatch } from "@/components/shop/Swatch"

/* Formulário de criar/editar produto. Os campos são texto (strings) enquanto
   a pessoa digita, e só viram números ao salvar. */
type Props = { product: Product | null; open: boolean; onClose: () => void; onSave: (p: Product) => void }

type Draft = { name: string; category: Category; price: string; stock: string; color: string; code: string; detail: string; description: string }

const toDraft = (p: Product | null): Draft => ({
  name: p?.name ?? "", category: p?.category ?? "tintas",
  price: p ? (p.price / 100).toFixed(2).replace(".", ",") : "",
  stock: p ? String(p.stock) : "10", color: p?.color ?? "#2B3BE0",
  code: p?.code ?? "", detail: p?.detail ?? "", description: p?.description ?? "",
})

const slug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export function ProductForm({ product, open, onClose, onSave }: Props) {
  const [d, setD] = useState<Draft>(toDraft(product))
  const [errors, setErrors] = useState<Record<string, string>>({})
  useEffect(() => { if (open) { setD(toDraft(product)); setErrors({}) } }, [open, product])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((old) => ({ ...old, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const price = parseMoney(d.price)
    const stock = Number(d.stock)
    const errs: Record<string, string> = {}
    if (d.name.trim().length < 2) errs.name = "Dê um nome ao produto."
    if (price === null || price === 0) errs.price = "Use um valor como 42,90."
    if (!Number.isInteger(stock) || stock < 0) errs.stock = "Use um número inteiro, 0 ou mais."
    if (!d.detail.trim()) errs.detail = "Ex.: Aquarela, tubo 15 ml."
    setErrors(errs)
    if (Object.keys(errs).length) return
    onSave({
      id: product?.id ?? `${slug(d.name)}-${Date.now().toString(36)}`,
      name: d.name.trim(), category: d.category, price: price!, stock, color: d.color,
      code: d.category === "tintas" && d.code.trim() ? d.code.trim().toUpperCase() : undefined,
      detail: d.detail.trim(), description: d.description.trim(),
    })
  }

  const err = (k: string) => errors[k] && <p className="text-sm text-destructive">{errors[k]}</p>

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogTitle className="text-xl font-bold">{product ? `Editar ${product.name}` : "Novo produto"}</DialogTitle>
        <DialogDescription>A vitrine é atualizada assim que você salvar.</DialogDescription>
        <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_160px]">
          <div className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="pf-name">Nome</Label><Input id="pf-name" value={d.name} onChange={(e) => set("name", e.target.value)} />{err("name")}</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="pf-cat">Categoria</Label>
                <Select value={d.category} onValueChange={(v) => set("category", v as Category)}>
                  <SelectTrigger id="pf-cat"><SelectValue /></SelectTrigger>
                  <SelectContent>{(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => <SelectItem key={c} value={c}>{CATEGORY_LABEL[c]}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label htmlFor="pf-code">Código do pigmento</Label><Input id="pf-code" value={d.code} onChange={(e) => set("code", e.target.value)} placeholder="PB29" disabled={d.category !== "tintas"} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label htmlFor="pf-price">Preço (R$)</Label><Input id="pf-price" inputMode="decimal" value={d.price} onChange={(e) => set("price", e.target.value)} placeholder="42,90" />{err("price")}</div>
              <div className="space-y-1.5"><Label htmlFor="pf-stock">Estoque</Label><Input id="pf-stock" type="number" min={0} value={d.stock} onChange={(e) => set("stock", e.target.value)} />{err("stock")}</div>
            </div>
            <div className="space-y-1.5"><Label htmlFor="pf-detail">Detalhe curto</Label><Input id="pf-detail" value={d.detail} onChange={(e) => set("detail", e.target.value)} placeholder="Aquarela, tubo 15 ml" />{err("detail")}</div>
            <div className="space-y-1.5"><Label htmlFor="pf-desc">Descrição</Label><Textarea id="pf-desc" rows={3} value={d.description} onChange={(e) => set("description", e.target.value)} /></div>
          </div>
          {/* Pré-visualização ao vivo do desenho do produto */}
          <div className="grid grid-cols-[120px_minmax(0,1fr)] items-start gap-3 sm:block sm:space-y-3">
            <div className="rounded-md bg-muted p-3"><Swatch category={d.category} color={d.color} title="Pré-visualização" /></div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-color">Cor</Label>
              <div className="flex items-center gap-2">
                <input id="pf-color" type="color" value={d.color} onChange={(e) => set("color", e.target.value)} className="h-11 w-14 cursor-pointer rounded border bg-transparent" />
                <span className="text-sm tabular-nums text-muted-foreground">{d.color.toUpperCase()}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
            <Button type="submit">{product ? "Salvar alterações" : "Criar produto"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

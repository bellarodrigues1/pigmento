import { useState } from "react"
import { Pencil, Plus, Search, Trash2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useStore } from "@/store/StoreContext"
import { CATEGORY_LABEL, type Product } from "@/types"
import { money } from "@/lib/format"
import { ProductForm } from "./ProductForm"
import { ConfirmDialog } from "./ConfirmDialog"
import { toast } from "sonner"

export function ProductsTable() {
  const { products, saveProduct, deleteProduct } = useStore()
  const [query, setQuery] = useState("")
  // `editing`: undefined = formulário fechado, null = novo produto, Product = editando
  const [editing, setEditing] = useState<Product | null | undefined>(undefined)
  const [toDelete, setToDelete] = useState<Product | null>(null)

  const list = products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative w-full sm:w-72">
          <span className="sr-only">Buscar produto</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input id="admin-busca" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar produto" className="h-10 pl-9" />
        </label>
        <Button onClick={() => setEditing(null)} className="ml-auto h-10"><Plus className="mr-1 size-4" />Novo produto</Button>
      </div>

      {/* overflow-x-auto: no celular a tabela rola para o lado em vez de quebrar o layout */}
      <div className="mt-4 overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead className="text-right">Preço</TableHead>
              <TableHead className="text-right">Estoque</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {list.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <div className="flex min-w-48 items-center gap-3">
                    <span className="size-6 shrink-0 rounded-full border" style={{ background: p.color }} aria-hidden />
                    <div><p className="font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">{p.detail}</p></div>
                  </div>
                </TableCell>
                <TableCell>{CATEGORY_LABEL[p.category]}</TableCell>
                <TableCell className="text-right tabular-nums">{money(p.price)}</TableCell>
                <TableCell className={`text-right font-semibold tabular-nums ${p.stock === 0 ? "text-destructive" : p.stock <= 5 ? "text-amber-600 dark:text-amber-400" : ""}`}>{p.stock}</TableCell>
                <TableCell className="text-right">
                  <div className="inline-flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(p)} aria-label={`Editar ${p.name}`}><Pencil className="size-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => setToDelete(p)} aria-label={`Excluir ${p.name}`} className="hover:text-destructive"><Trash2 className="size-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {list.length === 0 && (
              <TableRow><TableCell colSpan={5} className="py-10 text-center text-muted-foreground">Nenhum produto com esse nome.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ProductForm
        open={editing !== undefined}
        product={editing ?? null}
        onClose={() => setEditing(undefined)}
        onSave={(p) => { saveProduct(p); toast.success(editing ? "Produto salvo" : "Produto criado"); setEditing(undefined) }}
      />
      <ConfirmDialog
        open={!!toDelete}
        title={`Excluir ${toDelete?.name ?? ""}?`}
        description="O produto sai da vitrine e dos carrinhos. Pedidos antigos continuam com o registro."
        confirmLabel="Excluir produto"
        onCancel={() => setToDelete(null)}
        onConfirm={() => { if (toDelete) { deleteProduct(toDelete.id); toast("Produto excluído") } setToDelete(null) }}
      />
    </div>
  )
}

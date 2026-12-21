import { forwardRef, useMemo, useState } from "react"
import { Search } from "lucide-react"
import { useStore } from "@/store/StoreContext"
import { CATEGORY_LABEL, type Category } from "@/types"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductCard } from "./ProductCard"
import { cn } from "@/lib/utils"

type Sort = "relevancia" | "menor" | "maior" | "nome"
type Props = { onOpen: (id: string) => void }

// forwardRef deixa o componente pai segurar a referência do <section> (para rolar até ele)
export const Catalog = forwardRef<HTMLElement, Props>(function Catalog({ onOpen }, ref) {
  const { products } = useStore()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category | "todos">("todos")
  const [sort, setSort] = useState<Sort>("relevancia")

  /*
    ESTADO DERIVADO: a lista exibida não é guardada no estado, ela é
    CALCULADA a partir de produtos + filtros. Assim nunca fica dessincronizada.
  */
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter(
      (p) =>
        (category === "todos" || p.category === category) &&
        (!q || `${p.name} ${p.detail} ${p.code ?? ""}`.toLowerCase().includes(q))
    )
    const sorted = [...list] // copiamos antes de ordenar: sort() altera o array original
    if (sort === "menor") sorted.sort((a, b) => a.price - b.price)
    if (sort === "maior") sorted.sort((a, b) => b.price - a.price)
    if (sort === "nome") sorted.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
    // esgotados vão para o fim
    return sorted.sort((a, b) => Number(a.stock === 0) - Number(b.stock === 0))
  }, [products, query, category, sort])

  const chips: (Category | "todos")[] = ["todos", "tintas", "papeis", "pinceis", "cadernos"]

  return (
    <section ref={ref} id="catalogo" className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-wide text-3xl font-extrabold tracking-tight sm:text-4xl">Catálogo</h2>
        <p className="text-sm text-muted-foreground">{visible.length} de {products.length} produtos</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "h-10 rounded-full border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                category === c ? "border-foreground bg-foreground text-background" : "hover:bg-muted"
              )}
            >
              {c === "todos" ? "Todos" : CATEGORY_LABEL[c]}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row lg:ml-auto">
          <label className="relative flex-1 lg:w-64">
            <span className="sr-only">Buscar produto</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="busca" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nome ou pigmento" className="h-10 rounded-full pl-9" />
          </label>
          <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
            <SelectTrigger className="h-10 w-full rounded-full sm:w-44" aria-label="Ordenar">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevancia">Relevância</SelectItem>
              <SelectItem value="menor">Menor preço</SelectItem>
              <SelectItem value="maior">Maior preço</SelectItem>
              <SelectItem value="nome">Nome (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-md border border-dashed p-10 text-center">
          <p className="font-semibold">Nenhum produto encontrado{query && ` para “${query}”`}.</p>
          <button onClick={() => { setQuery(""); setCategory("todos") }} className="mt-3 text-primary underline underline-offset-4">
            Limpar filtros
          </button>
        </div>
      ) : (
        // Grade responsiva: 2 colunas no celular, 3 no tablet, 4 no desktop
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p) => <ProductCard key={p.id} product={p} onOpen={() => onOpen(p.id)} />)}
        </div>
      )}
    </section>
  )
})

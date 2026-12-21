import { useStore } from "@/store/StoreContext"
import { CATEGORY_LABEL, STATUS_LABEL, type Category } from "@/types"
import { money, shortDate } from "@/lib/format"

/* Visão geral: números calculados a partir dos pedidos (nada é guardado à parte). */
export function Overview({ onGoToProducts }: { onGoToProducts: () => void }) {
  const { orders, products } = useStore()
  const valid = orders.filter((o) => o.status !== "cancelado")
  const revenue = valid.reduce((s, o) => s + o.total, 0)
  const avg = valid.length ? Math.round(revenue / valid.length) : 0
  const lowStock = products.filter((p) => p.stock <= 5).sort((a, b) => a.stock - b.stock)

  // Soma de vendas por categoria -> barras horizontais feitas só com HTML/CSS
  const byCategory = valid
    .flatMap((o) => o.items)
    .reduce<Record<Category, number>>((acc, l) => ({ ...acc, [l.category]: acc[l.category] + l.price * l.qty }), { tintas: 0, papeis: 0, pinceis: 0, cadernos: 0 })
  const max = Math.max(1, ...Object.values(byCategory))
  const ranked = (Object.entries(byCategory) as [Category, number][]).sort((a, b) => b[1] - a[1])

  const figures = [
    { label: "Receita", value: money(revenue), note: "pedidos não cancelados" },
    { label: "Pedidos", value: String(valid.length), note: `${orders.filter((o) => o.status === "novo").length} aguardando envio` },
    { label: "Ticket médio", value: money(avg), note: "por pedido" },
    { label: "Estoque baixo", value: String(lowStock.length), note: "produtos com 5 ou menos", alert: lowStock.length > 0 },
  ]

  return (
    <div className="space-y-10">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border bg-border lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className="bg-background p-5">
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className={`font-wide mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl ${f.alert ? "text-destructive" : ""}`}>{f.value}</dd>
            <dd className="text-xs text-muted-foreground">{f.note}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <h3 className="text-lg font-bold">Vendas por categoria</h3>
          <ul className="mt-4 space-y-3">
            {ranked.map(([cat, value], i) => (
              <li key={cat}>
                <div className="flex justify-between text-sm"><span>{CATEGORY_LABEL[cat]}</span><span className="tabular-nums font-semibold">{money(value)}</span></div>
                <div className="mt-1 h-3 rounded-sm bg-muted">
                  {/* a categoria líder ganha a cor de destaque */}
                  <div className={`h-full rounded-sm ${i === 0 ? "bg-primary" : "bg-foreground/30"}`} style={{ width: `${(value / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold">Repor estoque</h3>
            <button onClick={onGoToProducts} className="text-sm text-primary underline underline-offset-4">Gerenciar produtos</button>
          </div>
          {lowStock.length === 0 ? (
            <p className="mt-4 text-muted-foreground">Todos os produtos têm mais de 5 unidades.</p>
          ) : (
            <ul className="mt-4 divide-y rounded-md border">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2"><span className="size-3 rounded-full border" style={{ background: p.color }} />{p.name}</span>
                  <span className={`font-semibold tabular-nums ${p.stock === 0 ? "text-destructive" : ""}`}>{p.stock === 0 ? "Esgotado" : `${p.stock} un.`}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section>
        <h3 className="text-lg font-bold">Últimos pedidos</h3>
        <ul className="mt-4 divide-y rounded-md border">
          {orders.slice(0, 4).map((o) => (
            <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
              <span><strong>{o.id}</strong> {o.customer.name}</span>
              <span className="text-muted-foreground">{shortDate(o.createdAt)}</span>
              <span>{STATUS_LABEL[o.status]}</span>
              <span className="font-semibold tabular-nums">{money(o.total)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

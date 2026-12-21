import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStore } from "@/store/StoreContext"
import { STATUS_LABEL, type OrderStatus } from "@/types"
import { money, shortDate } from "@/lib/format"
import { cn } from "@/lib/utils"

const STATUSES = Object.keys(STATUS_LABEL) as OrderStatus[]

export function OrdersTable() {
  const { orders, setOrderStatus } = useStore()
  const [filter, setFilter] = useState<OrderStatus | "todos">("todos")
  const list = orders.filter((o) => filter === "todos" || o.status === filter)

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por status">
        {(["todos", ...STATUSES] as const).map((s) => {
          const count = s === "todos" ? orders.length : orders.filter((o) => o.status === s).length
          return (
            <button key={s} onClick={() => setFilter(s)} aria-pressed={filter === s}
              className={cn("h-10 rounded-full border px-4 text-sm font-medium", filter === s ? "border-foreground bg-foreground text-background" : "hover:bg-muted")}>
              {s === "todos" ? "Todos" : STATUS_LABEL[s]} <span className="opacity-60">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pedido</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Itens</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {list.map((o) => (
              <TableRow key={o.id}>
                <TableCell className="whitespace-nowrap">
                  <p className="font-semibold">{o.id}</p>
                  <p className="text-xs text-muted-foreground">{shortDate(o.createdAt)}{o.sample ? ", exemplo" : ""}</p>
                </TableCell>
                <TableCell><p className="min-w-36">{o.customer.name}</p><p className="text-xs text-muted-foreground">{o.customer.city}</p></TableCell>
                <TableCell className="min-w-48 text-sm">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</TableCell>
                <TableCell className="text-right font-semibold tabular-nums">{money(o.total)}</TableCell>
                <TableCell>
                  <Select value={o.status} onValueChange={(v) => setOrderStatus(o.id, v as OrderStatus)}>
                    <SelectTrigger className="h-10 w-36" aria-label={`Status do pedido ${o.id}`}><SelectValue /></SelectTrigger>
                    <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}</SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
            {list.length === 0 && <TableRow><TableCell colSpan={5} className="py-10 text-center text-muted-foreground">Nenhum pedido com esse status.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

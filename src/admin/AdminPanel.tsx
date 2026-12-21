import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useStore } from "@/store/StoreContext"
import { Overview } from "./Overview"
import { ProductsTable } from "./ProductsTable"
import { OrdersTable } from "./OrdersTable"
import { ConfirmDialog } from "./ConfirmDialog"
import { toast } from "sonner"

/* Painel administrativo: três abas que leem e alteram a MESMA loja (useStore).
   Por isso, um pedido feito na vitrine aparece aqui imediatamente. */
export function AdminPanel() {
  const { resetDemo, orders } = useStore()
  const [tab, setTab] = useState("visao")
  const [confirmReset, setConfirmReset] = useState(false)
  const pending = orders.filter((o) => o.status === "novo").length

  return (
    <main className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-wide text-3xl font-extrabold tracking-tight sm:text-4xl">Painel da loja</h1>
          <p className="mt-1 text-muted-foreground">Gerencie produtos, estoque e pedidos. Os dados ficam salvos neste navegador.</p>
        </div>
        <Button variant="outline" onClick={() => setConfirmReset(true)}>Restaurar dados de exemplo</Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mt-8">
        <TabsList className="h-11">
          <TabsTrigger value="visao" className="h-9 px-4">Visão geral</TabsTrigger>
          <TabsTrigger value="produtos" className="h-9 px-4">Produtos</TabsTrigger>
          <TabsTrigger value="pedidos" className="h-9 px-4">
            Pedidos{pending > 0 && <span className="ml-1.5 rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground">{pending}</span>}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="visao" className="mt-6"><Overview onGoToProducts={() => setTab("produtos")} /></TabsContent>
        <TabsContent value="produtos" className="mt-6"><ProductsTable /></TabsContent>
        <TabsContent value="pedidos" className="mt-6"><OrdersTable /></TabsContent>
      </Tabs>

      <ConfirmDialog
        open={confirmReset}
        title="Restaurar dados de exemplo?"
        description="Produtos, pedidos e carrinho voltam ao estado inicial. O que você criou ou editou será perdido."
        confirmLabel="Restaurar"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => { resetDemo(); setConfirmReset(false); toast("Dados de exemplo restaurados") }}
      />
    </main>
  )
}

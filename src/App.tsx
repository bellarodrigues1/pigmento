import { useRef, useState } from "react"
import { StoreProvider } from "@/store/StoreContext"
import { useHashRoute } from "@/hooks/useHashRoute"
import { Header } from "@/components/Header"
import { Hero } from "@/components/shop/Hero"
import { Catalog } from "@/components/shop/Catalog"
import { ProductDialog } from "@/components/shop/ProductDialog"
import { CartSheet } from "@/components/shop/CartSheet"
import { CheckoutDialog } from "@/components/shop/CheckoutDialog"
import { AdminPanel } from "@/admin/AdminPanel"
import { Toaster } from "@/components/ui/sonner"

/*
  App é o "esqueleto": decide qual página mostrar (loja ou painel) e
  guarda apenas o estado de interface (o que está aberto). O estado de
  negócio (produtos, carrinho, pedidos) mora no StoreProvider.
*/
function Shell() {
  const route = useHashRoute()
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [productId, setProductId] = useState<string | null>(null)
  const catalogRef = useRef<HTMLElement>(null)

  const browse = () => catalogRef.current?.scrollIntoView({ behavior: "smooth" })

  return (
    <div className="flex min-h-screen flex-col">
      <Header route={route} onOpenCart={() => setCartOpen(true)} />

      {route === "loja" ? (
        <main className="flex-1">
          <Hero onPick={setProductId} onBrowse={browse} />
          <Catalog ref={catalogRef} onOpen={setProductId} />
        </main>
      ) : (
        <div className="flex-1"><AdminPanel /></div>
      )}

      <footer className="bg-[#15172B] text-white/80">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-4 py-8 text-sm sm:px-6">
          <p><span className="font-wide font-extrabold text-white">pigmento</span> é uma loja de demonstração para portfólio. Nenhum pagamento é cobrado.</p>
          <p>React, TypeScript, Tailwind e shadcn/ui</p>
        </div>
      </footer>

      <ProductDialog productId={productId} onClose={() => setProductId(null)} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} onBrowse={browse} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }} />
      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
      <Toaster position="bottom-center" />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}

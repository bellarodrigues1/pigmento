import { ShoppingBag } from "lucide-react"
import { useStore } from "@/store/StoreContext"
import type { Route } from "@/hooks/useHashRoute"
import { cn } from "@/lib/utils"

type Props = { route: Route; onOpenCart: () => void }

export function Header({ route, onOpenCart }: Props) {
  const { totals } = useStore()
  const link = (to: Route, label: string) => (
    <a
      href={"#" + to}
      aria-current={route === to ? "page" : undefined}
      className={cn(
        "rounded-full px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        route === to ? "bg-foreground text-background" : "hover:bg-muted"
      )}
    >
      {label}
    </a>
  )

  return (
    // sticky: o cabeçalho acompanha a rolagem
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-4 sm:px-6">
        <a href="#loja" className="mr-auto flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {/* logotipo: três gotas nas cores primárias da marca */}
          <svg viewBox="0 0 30 20" className="h-5 w-auto" aria-hidden>
            <circle cx="6" cy="10" r="6" fill="#2B3BE0" />
            <circle cx="15" cy="10" r="6" fill="#FFC21A" />
            <circle cx="24" cy="10" r="6" fill="#C8235A" />
          </svg>
          <span className="font-wide text-xl font-extrabold tracking-tight">pigmento</span>
        </a>
        <nav className="flex items-center gap-1" aria-label="Principal">
          {link("loja", "Loja")}
          {link("painel", "Painel")}
        </nav>
        <button
          onClick={onOpenCart}
          className="relative grid size-11 place-items-center rounded-full border hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Abrir carrinho, ${totals.count} ${totals.count === 1 ? "item" : "itens"}`}
        >
          <ShoppingBag className="size-5" />
          {totals.count > 0 && (
            <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
              {totals.count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

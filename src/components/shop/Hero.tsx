import { useStore } from "@/store/StoreContext"
import { Swatch } from "./Swatch"
import { money } from "@/lib/format"

/*
  HERO: a primeira coisa que a pessoa vê.
  A "cartela de cores" à direita é o elemento memorável do site: é como o
  cartão onde pintores testam cada tinta. Cada pincelada é um produto real
  do catálogo e abre o detalhe ao ser clicada.
*/
type Props = { onPick: (id: string) => void; onBrowse: () => void }

export function Hero({ onPick, onBrowse }: Props) {
  const { products } = useStore()
  const paints = products.filter((p) => p.category === "tintas").slice(0, 6)

  return (
    <>
      <section className="bg-[#2B3BE0] text-white">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:py-16">
          <div>
            <h1 className="font-wide text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Tintas, papéis e pincéis para o seu ateliê
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">
              Pigmentos de qualidade profissional, papéis de algodão e pincéis
              escolhidos por quem pinta todos os dias.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onBrowse} className="h-12 rounded-full bg-[#FFC21A] px-6 font-semibold text-[#15172B] hover:bg-[#ffd04d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B3BE0]">
                Ver catálogo
              </button>
              <a href="#painel" className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 font-semibold hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Abrir painel da loja
              </a>
            </div>
          </div>

          {/* Cartela de cores */}
          <div className="rounded-md bg-[#FCFCFA] p-5 text-[#15172B] shadow-[0_30px_60px_-20px_rgba(10,14,80,.55)] sm:p-7 md:rotate-[-2deg]">
            <p className="font-narrow text-sm text-[#15172B]/60">Cartela de cores, aquarela e acrílica</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3">
              {paints.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => onPick(p.id)}
                    className="group w-full rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3BE0]"
                  >
                    <Swatch category="tintas" color={p.color} className="transition-transform duration-200 group-hover:-rotate-3" title={p.name} />
                    <span className="block text-sm font-semibold leading-tight">{p.name}</span>
                    <span className="block text-xs text-[#15172B]/60">{p.code}, {money(p.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* faixa de apoio em amarelo cádmio com as condições da loja */}
      <section className="bg-[#FFC21A] text-[#15172B]">
        <ul className="mx-auto flex max-w-[1240px] flex-wrap gap-x-8 gap-y-1 px-4 py-3 text-sm font-medium sm:px-6">
          <li>Frete grátis acima de R$ 199</li>
          <li>Cupom ATELIE10 dá 10% de desconto</li>
          <li>Troca em até 30 dias</li>
        </ul>
      </section>
    </>
  )
}

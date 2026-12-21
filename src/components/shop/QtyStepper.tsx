import { Minus, Plus } from "lucide-react"

/* Botões − e + para quantidade. Componente pequeno e reutilizável
   (usado no carrinho e no detalhe do produto). */
type Props = { value: number; max: number; onChange: (n: number) => void; min?: number; label: string }

export function QtyStepper({ value, max, onChange, min = 0, label }: Props) {
  const btn = "grid size-10 place-items-center rounded-full hover:bg-muted disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <div className="inline-flex items-center rounded-full border" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Diminuir quantidade">
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center tabular-nums font-semibold" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar quantidade">
        <Plus className="size-4" />
      </button>
    </div>
  )
}

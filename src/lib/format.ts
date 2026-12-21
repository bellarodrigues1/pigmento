// Intl.NumberFormat formata moeda no padrão brasileiro: R$ 1.234,56
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })

export const money = (cents: number) => brl.format(cents / 100)

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })

/** Converte "42,90" ou "42.90" digitado pelo usuário em centavos (4290) */
export function parseMoney(text: string): number | null {
  const clean = text.replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")
  const value = Number(clean)
  return Number.isFinite(value) && value >= 0 ? Math.round(value * 100) : null
}


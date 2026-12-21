import type { Category } from "@/types"
import { cn } from "@/lib/utils"

/*
  DESENHO DO PRODUTO EM SVG
  Em vez de fotos, cada categoria é desenhada com formas simples e pintada
  com a cor do produto. Vantagens: arquivo leve, nítido em qualquer tela
  e qualquer produto novo criado no painel já "ganha" uma imagem.
*/

/** Decide se uma cor é clara (para desenhar um contorno visível) */
export function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.8
}

type Props = { category: Category; color: string; className?: string; title?: string }

export function Swatch({ category, color, className, title }: Props) {
  const edge = isLight(color) ? "hsl(var(--foreground) / .25)" : "none"
  return (
    <svg viewBox="0 0 200 150" className={cn("block w-full h-auto", className)} role="img" aria-label={title}>
      {category === "tintas" && (
        <g>
          {/* pincelada principal com borda irregular */}
          <path d="M14 82C30 52 78 44 112 49c30 4 58-6 76 9 9 8 3 26-15 32-32 10-72 6-108 12-28 4-57 2-51-20Z" fill={color} stroke={edge} strokeWidth="1.5" />
          {/* "pincel seco" no fim do traço */}
          <g stroke={color} strokeLinecap="round" opacity=".85">
            <path d="M150 54h44" strokeWidth="3" />
            <path d="M160 96h30" strokeWidth="2.5" />
            <path d="M24 66h30" strokeWidth="2" />
          </g>
          {/* gota de tinta */}
          <circle cx="40" cy="118" r="7" fill={color} stroke={edge} strokeWidth="1.5" />
        </g>
      )}
      {category === "papeis" && (
        <g strokeWidth="1.5" stroke="hsl(var(--foreground) / .2)">
          <rect x="44" y="28" width="104" height="96" rx="2" fill={color} opacity=".55" transform="rotate(-9 96 76)" />
          <rect x="48" y="26" width="104" height="96" rx="2" fill={color} opacity=".8" transform="rotate(5 100 74)" />
          <rect x="50" y="24" width="104" height="100" rx="2" fill={color} />
          {/* textura do papel */}
          <path d="M64 50h40M64 62h70M64 74h56" stroke={isLight(color) ? "hsl(var(--foreground) / .12)" : "rgba(255,255,255,.18)"} strokeLinecap="round" />
        </g>
      )}
      {category === "pinceis" && (
        <g transform="rotate(-32 100 75)">
          <rect x="62" y="68" width="122" height="14" rx="7" fill={color} stroke={edge} strokeWidth="1.5" />
          <rect x="40" y="66" width="26" height="18" rx="2" fill="#B9BDC9" />
          <path d="M40 66C26 66 14 72 6 75c8 3 20 9 34 9Z" fill="#C79A5B" />
          <path d="M40 70C30 71 20 73 12 75" stroke="#8D6A3A" strokeWidth="1.5" fill="none" />
        </g>
      )}
      {category === "cadernos" && (
        <g>
          <rect x="58" y="22" width="94" height="110" rx="4" fill="#F1EFEA" stroke="hsl(var(--foreground) / .2)" strokeWidth="1.5" transform="translate(5 3)" />
          <rect x="54" y="20" width="94" height="110" rx="4" fill={color} stroke={edge} strokeWidth="1.5" />
          <rect x="54" y="20" width="14" height="110" rx="3" fill="#000" opacity=".18" />
          <rect x="132" y="20" width="5" height="110" fill={isLight(color) ? "#15172B" : "#FFC21A"} opacity=".9" />
          <rect x="82" y="46" width="44" height="16" rx="2" fill="#FFFFFF" opacity=".9" />
        </g>
      )}
    </svg>
  )
}

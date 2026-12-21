import { useEffect, useState } from "react"

/*
  ROTEAMENTO SIMPLES PELO HASH DA URL
  #loja -> vitrine | #painel -> painel administrativo
  Sem biblioteca: escutamos o evento "hashchange" do navegador.
  Em projetos maiores, use React Router.
*/
export type Route = "loja" | "painel"

const read = (): Route => (location.hash === "#painel" ? "painel" : "loja")

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(read)
  useEffect(() => {
    const onChange = () => { setRoute(read()); window.scrollTo(0, 0) }
    addEventListener("hashchange", onChange)
    return () => removeEventListener("hashchange", onChange) // limpeza ao desmontar
  }, [])
  return route
}

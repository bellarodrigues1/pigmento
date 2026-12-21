# Guia de estudo do código

Leia nesta ordem. Cada arquivo também tem comentários explicando os trechos importantes.

## 1. A ideia geral

```
            ┌──────────────── StoreProvider (estado global) ───────────────┐
            │  products · cart · orders · coupon                           │
            │  + ações: addToCart, placeOrder, saveProduct, ...            │
            └───────▲───────────────────────▲──────────────────────▲───────┘
                    │ useStore()            │ useStore()           │ useStore()
              Header (contador)      Loja (vitrine, carrinho)   Painel (admin)
```

Loja e painel não conversam entre si diretamente. Os dois leem e alteram **a mesma
fonte de dados**. Por isso, ao confirmar um pedido na loja, ele aparece no painel na hora,
e um produto criado no painel aparece na vitrine.

## 2. Tipos — `src/types.ts`

Começamos descrevendo os dados. O TypeScript passa a avisar se você escrever
`product.preco` em vez de `product.price`, ou esquecer um campo.

Detalhe importante: **preços são guardados em centavos** (`4290` = R$ 42,90).
Em JavaScript, `0.1 + 0.2` dá `0.30000000000000004`. Com inteiros isso não acontece.
A conversão para "R$ 42,90" acontece só na hora de exibir, em `lib/format.ts`,
com `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })`.

## 3. Regras de negócio — `src/store/pricing.ts`

Subtotal, desconto, frete e "quanto falta para o frete grátis" são **funções puras**:
recebem dados e devolvem um resultado, sem usar React. Vantagens:

- dá para testar sem abrir o navegador;
- se a regra mudar (frete grátis acima de R$ 250), você muda em um só lugar.

## 4. Estado global — `src/store/StoreContext.tsx`

O arquivo mais importante do projeto. Três conceitos:

**useReducer.** Em vez de vários `useState` espalhados, todo o estado da loja fica num
objeto, e só muda por meio de **ações**:

```ts
dispatch({ type: "cart/add", productId: "aq-ultramar" })
```

O `reducer` é uma função `(estadoAtual, ação) => novoEstado`. Repare que ele **nunca
altera o objeto antigo**: sempre cria um novo com `{ ...state, cart: [...] }`. O React
compara referências para saber o que redesenhar, então mutar o array antigo faria a
tela não atualizar.

Regras ficam centralizadas no reducer. Exemplo: `cart/add` usa `clamp` para que a
quantidade nunca passe do estoque, e `order/place` baixa o estoque, salva o pedido e
esvazia o carrinho numa única operação.

**Context.** `StoreProvider` envolve o app e disponibiliza o estado. Qualquer componente
usa `const { cart, addToCart } = useStore()` sem precisar receber props de componente
em componente ("prop drilling").

**Persistência.** Um `useEffect` grava o estado no `localStorage` sempre que ele muda,
e `loadState` lê de volta ao abrir a página. Tudo dentro de `try/catch`, porque o
navegador pode bloquear o acesso. Num e-commerce de verdade, isso seria uma API com
banco de dados; o reducer continuaria útil para o estado da interface.

**useMemo.** `lines` e `totals` só são recalculados quando carrinho, produtos ou cupom
mudam, não a cada renderização.

## 5. Roteamento — `src/hooks/useHashRoute.ts`

Um hook customizado de 15 linhas: lê `location.hash` (`#loja` ou `#painel`) e escuta o
evento `hashchange`. O `return () => removeEventListener(...)` dentro do `useEffect` é a
**limpeza**: evita deixar ouvintes duplicados quando o componente sai da tela.
Em projetos maiores, use React Router; aqui, entender o mecanismo vale mais.

## 6. Componentes da loja — `src/components/shop/`

| Arquivo | O que ensina |
|---|---|
| `Swatch.tsx` | SVG desenhado em código. Cada categoria vira um desenho (pincelada, papel, pincel, caderno) pintado com a cor do produto. Produtos novos "ganham imagem" automaticamente. |
| `Catalog.tsx` | **Estado derivado**: a lista exibida não fica no estado, é calculada a partir de produtos + filtros com `useMemo`. Também mostra `forwardRef`, usado para o botão "Ver catálogo" rolar até a seção. |
| `ProductCard.tsx` | Leitura do estado global (quantos já estão no carrinho) para desabilitar o botão no limite do estoque. |
| `ProductDialog.tsx` | Recebe só o `id`, e busca o produto na loja. Assim uma edição no painel aparece aqui na hora. |
| `QtyStepper.tsx` | Componente pequeno e reutilizável, usado no carrinho e no detalhe. |
| `CartSheet.tsx` | `e.preventDefault()` no formulário do cupom, mensagens de erro claras, barra de progresso com `style={{ width: % }}`. |
| `CheckoutDialog.tsx` | Validação manual de formulário, com `aria-invalid` e `aria-describedby` para leitores de tela, e uma tela de sucesso. |

## 7. Painel — `src/admin/`

- `AdminPanel.tsx`: abas do shadcn/ui (`Tabs`) controladas por estado, para o link
  "Gerenciar produtos" da visão geral conseguir trocar de aba.
- `Overview.tsx`: métricas calculadas com `filter` e `reduce` a partir dos pedidos.
  O gráfico de barras é feito só com `div` e largura em porcentagem, sem biblioteca.
- `ProductsTable.tsx`: um único estado `editing` resolve três situações:
  `undefined` = formulário fechado, `null` = novo produto, `Product` = editando.
- `ProductForm.tsx`: campos guardados como texto enquanto a pessoa digita e
  convertidos para número só ao salvar (`parseMoney("42,90")` → `4290`).
- `ConfirmDialog.tsx`: substitui o `confirm()` do navegador por um diálogo próprio.

## 8. Design — `src/index.css` e `tailwind.config.js`

As cores são **variáveis CSS** (`--primary`, `--accent`...). O Tailwind lê essas
variáveis, então `bg-primary` muda sozinho no tema escuro. Paleta:

| Nome | Cor | Uso |
|---|---|---|
| Azul ultramar | `#2B3BE0` | cor dominante, botões principais |
| Amarelo cádmio | `#FFC21A` | destaque: CTA do topo, contadores, avisos de estoque |
| Nanquim | `#15172B` | texto e rodapé |
| Papel | `#FCFCFA` | fundo |

A fonte **Archivo** tem um eixo de largura variável: a classe `.font-wide`
(`font-stretch: 125%`) deixa os títulos expandidos, e essa é a "voz" visual da marca.

## 9. Ideias para evoluir (bons próximos passos de portfólio)

1. **Testes**: escreva testes com Vitest para `pricing.ts` e para o reducer.
2. **Backend**: troque o `localStorage` por uma API (Supabase, Firebase ou Node + Postgres).
3. **Autenticação**: proteja a rota `#painel` com login.
4. **React Router**: páginas reais por produto (`/produto/azul-ultramar`), boas para SEO.
5. **Pagamento**: integre o modo de teste do Mercado Pago ou Stripe.
6. **Imagens reais**: adicione upload de fotos no formulário de produto.

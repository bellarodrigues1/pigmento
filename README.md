# Pigmento

**Loja de materiais de arte com painel de vendas** · React 19 · TypeScript · Tailwind CSS · shadcn/ui

Na Pigmento, cada pincelada da cartela de cores abre uma tinta do catálogo. A mesma aplicação acompanha o pedido do carrinho até o painel da loja, onde é possível conferir a mudança no estoque e atualizar o status da entrega.

![Vitrine da Pigmento com cartela interativa e filtros do catálogo](docs/loja.png)

## Experimente a loja

[Baixe a demonstração em HTML](https://github.com/bellarodrigues1/pigmento/raw/refs/heads/main/bundle.html) e abra o arquivo no navegador. Também é possível baixar o repositório em **Code → Download ZIP**, extrair a pasta e abrir `bundle.html`.

1. Escolha **Azul Ultramar** e adicione duas unidades ao carrinho.
2. Aplique o cupom `ATELIE10`. O desconto de 10% entra antes do cálculo do frete. A entrega é grátis quando o valor com desconto atinge R$ 199,00.
3. Finalize a compra com dados fictícios. Abra **Painel → Pedidos** e altere o status do novo pedido para **Enviado**.
4. Em **Produtos**, confira o estoque da tinta. Use **Restaurar dados de exemplo** para recomeçar a demonstração.

> **Projeto de estudo.** O checkout é simulado, sem cobrança. O painel é aberto, sem autenticação. Os dados ficam no navegador via `localStorage`. Não insira dados pessoais reais.

## Painel administrativo

O painel mostra receita, ticket médio, vendas por categoria e produtos que precisam de reposição. A equipe pode cadastrar e editar produtos, consultar pedidos e filtrar por status.

![Painel com indicadores de vendas e alertas de estoque](docs/painel.png)

## Desenvolvimento local

Use Node.js 24 e pnpm. Na pasta do projeto, execute

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra a URL indicada pelo Vite. Use `#loja` para o catálogo e `#painel` para a administração.

| Comando | Finalidade |
| --- | --- |
| `node --test pricing.test.mjs` | Verificar quantidade, frete, desconto, carrinho vazio e itens removidos |
| `pnpm lint` | Analisar o código com Oxlint |
| `pnpm build` | Conferir os tipos e gerar a versão de produção em `dist/` |
| `pnpm preview` | Visualizar o resultado do build |

## Organização do código

- [Vitrine e checkout](src/components/shop/) · filtros, escolha de produtos, carrinho e validação do formulário.
- [Regras de preço](src/store/pricing.ts) · cálculos em centavos para evitar erros de arredondamento.
- [Estado da loja](src/store/StoreContext.tsx) · Context e reducer compartilhados pela vitrine e pelo painel.
- [Administração](src/admin/) · indicadores, edição do catálogo e acompanhamento de pedidos.
- [Dados de demonstração](src/data/seed.ts) · produtos e pedidos iniciais.

O [guia do projeto](GUIA.md) explica o fluxo de dados e as decisões de implementação.

Projeto de portfólio de **Isabella Rodrigues**, desenvolvido com auxílio do Claude.

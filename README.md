# Demo Zustand · Gestão de Estado no Cliente

Projeto de apoio à atividade "Gestão de Estado do Cliente" da disciplina Intelligent Web Development (MBA em Engenharia de Software), feito por Matheus Mendes (RA 2602693) e Nicoli Ferreira (RA 2602672). A explicação completa está no PDF entregue com a atividade; a fonte HTML dele fica em `relatorio/`.

A aplicação é uma loja simples com carrinho de compras. O cabeçalho, a lista de produtos e o painel do carrinho ficam em ramos diferentes da árvore de componentes e compartilham o mesmo estado por meio de uma store do [Zustand](https://github.com/pmndrs/zustand), sem passar props entre eles.

## Como rodar

Requisitos: Git e Node.js 20.19 ou mais recente (exigência do Vite 8).

```bash
git clone https://github.com/msmendes-impacta/demo-zustand.git
cd demo-zustand
npm install
npm run dev
```

Abra o endereço que o Vite mostrar no terminal (normalmente http://localhost:5173).

## O que observar

Cada componente exibe um selo amarelo `renders: N` com a quantidade de vezes que foi renderizado. Ao adicionar produtos, só os componentes que leem o carrinho (CartBadge, CartPanel e CartSummary) têm o contador aumentado. Header, App e os cards de produto continuam em 1.

Outros pontos:

- Recarregue a página (F5): o carrinho continua lá, graças ao middleware `persist`.
- "Finalizar pedido" chama `src/services/checkout.js`, uma função comum (fora do React) que lê e limpa a store com `getState()`.

## Estrutura

```
src/
├── store/useCartStore.js     store do carrinho: estado, ações, seletores e persist
├── services/checkout.js      uso da store fora de componentes React
├── data/products.js          catálogo fixo
├── components/
│   ├── Header.jsx            não lê o carrinho
│   ├── CartBadge.jsx         lê só a quantidade de itens
│   ├── ProductList.jsx
│   ├── ProductCard.jsx       lê só a ação addItem
│   ├── CartPanel.jsx         lê a lista de itens
│   ├── CartItem.jsx
│   ├── CartSummary.jsx       lê só o total
│   ├── RenderCounter.jsx     selo "renders: N"
│   └── useRenderCount.js     hook que conta renderizações
├── App.jsx
└── main.jsx
relatorio/                    fonte HTML do PDF entregue
```

O `StrictMode` foi retirado de `main.jsx` de propósito: em desenvolvimento ele renderiza tudo duas vezes e distorceria os contadores.

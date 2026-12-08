import { useCartStore, selectTotal } from '../store/useCartStore'

/**
 * Função comum de JavaScript, fora de qualquer componente React.
 * Mesmo assim ela consegue ler e alterar a store via getState(),
 * algo que não seria possível com useState ou Context.
 */
export function checkout() {
  const state = useCartStore.getState()
  if (state.items.length === 0) return null

  const order = {
    number: Math.floor(Math.random() * 90000) + 10000,
    items: state.items.length,
    total: selectTotal(state),
  }
  // Aqui entraria o POST para a API de pedidos.
  state.clear()
  return order
}

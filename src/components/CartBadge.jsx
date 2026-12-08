import { useCartStore, selectCount } from '../store/useCartStore'
import RenderBadge from './RenderCounter'
import { useRenderCount } from './useRenderCount'

// Está no cabeçalho, longe da lista de produtos e do carrinho.
// Assina apenas a quantidade total de itens.
export default function CartBadge() {
  const count = useCartStore(selectCount)
  const renders = useRenderCount()

  return (
    <div className="cart-badge">
      🛒 <strong>{count}</strong> {count === 1 ? 'item' : 'itens'}
      <RenderBadge count={renders} />
    </div>
  )
}

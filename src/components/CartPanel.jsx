import { useCartStore } from '../store/useCartStore'
import CartItem from './CartItem'
import CartSummary from './CartSummary'
import RenderBadge from './RenderCounter'
import { useRenderCount } from './useRenderCount'

export default function CartPanel() {
  const items = useCartStore((state) => state.items)
  const clear = useCartStore((state) => state.clear)
  const renders = useRenderCount()

  return (
    <aside className="cart">
      <div className="cart-head">
        <h2>Carrinho</h2>
        <RenderBadge count={renders} />
      </div>
      {items.length === 0 ? (
        <p className="empty">Seu carrinho está vazio.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <button className="link" onClick={clear}>Esvaziar carrinho</button>
        </>
      )}
      <CartSummary />
    </aside>
  )
}

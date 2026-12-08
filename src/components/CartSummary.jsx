import { useState } from 'react'
import { useCartStore, selectTotal } from '../store/useCartStore'
import { checkout } from '../services/checkout'
import RenderBadge from './RenderCounter'
import { useRenderCount } from './useRenderCount'
import { formatBRL } from '../format'

export default function CartSummary() {
  const total = useCartStore(selectTotal)
  // Estado local (useState): só este componente precisa saber do último pedido.
  const [lastOrder, setLastOrder] = useState(null)
  const renders = useRenderCount()

  function handleCheckout() {
    setLastOrder(checkout())
  }

  return (
    <div className="summary">
      <RenderBadge count={renders} />
      <div className="total">
        Total: <strong>{formatBRL(total)}</strong>
      </div>
      <button onClick={handleCheckout} disabled={total === 0}>
        Finalizar pedido
      </button>
      {lastOrder && (
        <p className="order-ok">
          Pedido #{lastOrder.number} enviado ({formatBRL(lastOrder.total)}).
        </p>
      )}
    </div>
  )
}

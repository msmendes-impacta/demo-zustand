import { useCartStore } from '../store/useCartStore'
import { formatBRL } from '../format'

export default function CartItem({ item }) {
  const changeQty = useCartStore((state) => state.changeQty)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <li className="cart-item">
      <span>{item.emoji} {item.name}</span>
      <div className="qty">
        <button onClick={() => changeQty(item.id, -1)} aria-label="Diminuir">−</button>
        <span>{item.qty}</span>
        <button onClick={() => changeQty(item.id, +1)} aria-label="Aumentar">+</button>
      </div>
      <span className="line-total">{formatBRL(item.price * item.qty)}</span>
      <button className="link" onClick={() => removeItem(item.id)}>remover</button>
    </li>
  )
}

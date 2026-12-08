import { useCartStore } from '../store/useCartStore'
import RenderBadge from './RenderCounter'
import { useRenderCount } from './useRenderCount'
import { formatBRL } from '../format'

// Assina só a ação addItem. Funções da store têm referência estável,
// então adicionar itens ao carrinho não re-renderiza os cards.
export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem)
  const renders = useRenderCount()

  return (
    <article className="card">
      <RenderBadge count={renders} />
      <div className="emoji">{product.emoji}</div>
      <h3>{product.name}</h3>
      <p className="price">{formatBRL(product.price)}</p>
      <button onClick={() => addItem(product)}>Adicionar</button>
    </article>
  )
}

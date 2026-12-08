import CartBadge from './CartBadge'
import RenderBadge from './RenderCounter'
import { useRenderCount } from './useRenderCount'

// O Header não recebe nem lê nada do carrinho: ele só posiciona o CartBadge.
// Repare que o contador dele não sobe quando o carrinho muda.
export default function Header() {
  const renders = useRenderCount()

  return (
    <header className="header">
      <div>
        <h1>Lojinha Zustand</h1>
        <p className="subtitle">Demo de gestão de estado no cliente</p>
      </div>
      <div className="header-right">
        <RenderBadge count={renders} />
        <CartBadge />
      </div>
    </header>
  )
}

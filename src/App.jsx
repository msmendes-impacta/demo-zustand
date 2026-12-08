import Header from './components/Header'
import ProductList from './components/ProductList'
import CartPanel from './components/CartPanel'
import RenderBadge from './components/RenderCounter'
import { useRenderCount } from './components/useRenderCount'

// O App não guarda estado nenhum e não passa props de carrinho para ninguém.
// Compare com a abordagem de "prop drilling" do slide 29.
export default function App() {
  const renders = useRenderCount()

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <ProductList />
        <CartPanel />
      </main>
      <footer className="footer">
        App <RenderBadge count={renders} /> · os selos “renders” mostram quantas vezes
        cada componente foi renderizado. Adicione produtos e veja quais mudam.
      </footer>
    </div>
  )
}

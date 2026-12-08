import { products } from '../data/products'
import ProductCard from './ProductCard'

export default function ProductList() {
  return (
    <section>
      <h2>Produtos</h2>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

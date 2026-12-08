// Selo visual com o número de renderizações (ver useRenderCount.js).
export default function RenderBadge({ count }) {
  return (
    <span className="render-badge" title="Quantidade de renderizações deste componente">
      renders: {count}
    </span>
  )
}
